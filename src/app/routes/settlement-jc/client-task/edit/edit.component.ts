import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';
import { idCard } from '../../../../utils/form-validator';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { first } from 'lodash';
import {
  promoterConfig,
  goodsClassConfig,
  provinceConfig,
} from '../../../../selects/index.select';
import { centralizedProcurementForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-settlement-jc-client-task-edit',
  templateUrl: './edit.component.html',
})
export class SettlementApplyJcClientTaskEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  isCopy: boolean = false
  /** 所属公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies')
  /** 推广人 */
  promoter: any
  /** 推广人选择 */
  promoterConfig: selectModal = promoterConfig({ params: { favor: 1 } });
  /** 品类信息 */
  goods: any
  /** 品类信息选择 */
  goodsConfig: selectModal = goodsClassConfig({ params: {} });
  /** 省份 */
  provinceData: any;
  /** 省份配置 */
  provinceConfig: selectModal = provinceConfig({});
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _settlementJcService: SettlementJcService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      province_id: [null, [Validators.required]],
      promoter_id: [null, [Validators.required]],
      id_card_no: [null, [Validators.required]],
      protocol_number: [null],
      goods_class_id: [null, [Validators.required]],
      effective_month: [null, [Validators.required]],
      validated_month: [null, [Validators.required]],
      memo: [null]
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementJcService.viewCentralizedProcurement(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            sys_company_id: res.data.sys_company_id,
            province_id: res.data.province_id,
            promoter_id: res.data.promoter_id,
            id_card_no: res.data.id_card_no,
            protocol_number: res.data.protocol_number,
            goods_class_id: res.data.goods_class_id,
            effective_month: res.data.effective_month,
            validated_month: res.data.validated_month,
            memo: res.data.memo,
          });

          this.promoter = res.data.promoter
          this.goods = res.data.goods_class
          this.provinceData = res.data.province
          this.i = res.data;
        }
      });
    }
  }


  /**
   * 所属公司值变化回调
   * @param {number|number[]} value
   */
  sysCompanyChange(value): void {
    this.promoterConfig.params.sys_company_id = value;
    this.goodsConfig.params.sys_company_id = value
    this.validateForm.patchValue({
      promoter_id: null,
      goods_class_id: null,
    });
  }
  //生效日期回调
  onChangeEffectiveMonth(value): void {
    let data = JSON.parse(JSON.stringify(this.validateForm.getRawValue()))
    let date = new Date(new Date(data.effective_month).getTime())
    this.validateForm.patchValue({
      validated_month: format(date.setMonth(date.getMonth() + 11), 'YYYY-MM')
    });
  }
  //失效日期回调
  onChangeValidatedMonth(value): void {
    let data = JSON.parse(JSON.stringify(this.validateForm.getRawValue()))
    let effectiveMonth = format(data.effective_month, 'YYYY-MM')
    let validatedMonth = format(data.validated_month, 'YYYY-MM')
    let validatedMDate = new Date(new Date(data.effective_month).getTime())
    if (this.monthsBetween(effectiveMonth, validatedMonth) > 11) {
      this.validateForm.patchValue({
        validated_month: format(validatedMDate.setMonth(validatedMDate.getMonth() + 11), 'YYYY-MM')
      });
      this._message.info('月跨度不能超过11个月~');
      return
    }
  }

  //获取11个月后的月份
  monthsBetween(date1, date2) {
    // 将输入日期转换为Date对象
    var startDate = new Date(date1);
    var endDate = new Date(date2);
    // 计算年份差
    var years = endDate.getFullYear() - startDate.getFullYear();
    // 计算月份差
    var months = endDate.getMonth() - startDate.getMonth();
    // 如果月份差为负数，则说明endDate在startDate之前，需要减去年份差以确保正确的月份差
    if (months < 0) {
      months += 12;
      years--;
    }
    // 返回总月份差
    return years * 12 + months;
  }
  //根据年月获去最后一天
  getLastDayOfRandomMonth(dateString) {
    const [year, month] = dateString.split('-').map(Number);
    const date = new Date(year, month, 0);
    const lastDay = date.getDate();
    return `${year}-${month}-${lastDay}`;
  }
  /**
   * 提交表单
   * @param {centralizedProcurementForm} value
   */
  submitForm(value: centralizedProcurementForm): void {
    let data = JSON.parse(JSON.stringify(value))
    let idCardList: any = idCard(data.id_card_no)
    data.effective_month = format(data.effective_month, 'YYYY-MM') + '-01'
    data.validated_month = this.getLastDayOfRandomMonth(format(data.validated_month, 'YYYY-MM'))
    if (idCardList.length > 0) {
      this._message.info(idCardList[0].message);
      return
    }
    if (this.record.id > 0 && !this.isCopy) {
      this._settlementJcService
        .editCentralizedProcurement(this.record.id, data)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else if (this.record.id > 0 && this.isCopy) {
      delete data.id
      this._settlementJcService.addCentralizedProcurement(data).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementJcService.addCentralizedProcurement(data).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  /**
 * 推广人选择回调
 * @param {any} item 当前选择的值
 */
  promoterChange(item: any[]): void {
    if (first(item).checked) {
      this.validateForm.patchValue({
        id_card_no: first(item).id_card,
      });
    }
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
