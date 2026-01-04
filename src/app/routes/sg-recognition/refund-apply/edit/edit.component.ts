import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { payerListConfig, companyConfig, ufCustomerConfig, ufUserConfig, goodsDataConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-sg-recognition-refund-apply-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionRefundApplyEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  isDisabled = false
  /** 打款人 */
  payer_List: any
  payerListConfig: selectModal = payerListConfig({
    params: {},
  });
  /** 业务员 */
  operatorData: any;
  operatorConfig: selectModal = ufCustomerConfig({});
  /**单位 */
  deliveryCompanyData: any
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'];
  /** 货品配置 */
  goodsData: any = {}
  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({ params: {} });
  searchSchema: SFSchema = {
    properties: {},
  };

  /**
 * 计算发货数量列总和
 * @returns {number}
 */
  get gstSkxtypeData(): any {
    let list = this.skxtypeData
    list.forEach(ele => {
      if (ele.value === 2) {
        ele.nzDisabled = true
      } else {
        ele.nzDisabled = false
      }
    });
    return list
  }

  constructor(
    private modal: NzModalRef,
    private _sgRecognitionService: SgRecognitionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      apply_at: [format(new Date(), 'YYYY-MM-DD'), [Validators.required]],
      skxtype: [null, [Validators.required]],
      payer_id: [null, [Validators.required]],
      delivery_company_id: [null],
      operator_id: [null],
      region: [null, [Validators.required]],
      goods_id: [null],
      bank_account: [null, [Validators.required]],
      bank_deposit: [null, [Validators.required]],
      bank_no: [null, [Validators.required]],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._sgRecognitionService.getTkApply(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.payerListConfig.params['sys_company_id'] = data.sys_company_id;
          this.goodsDataConfig.params['sys_company_id'] = data.sys_company_id;
          // 1 市场保证金  2 推广保证金 3 待查款
          if ((data.dtls_count > 0 && (data.skxtype == 1 || data.skxtype == 3)) || data.skxtype == 2) {
            this.isDisabled = true
          }
          this.validateForm.patchValue({
            sys_company_id: data.sys_company_id,
            apply_at: data.apply_at,
            skxtype: data.skxtype,
            payer_id: data.payer_id,
            delivery_company_id: data.delivery_company_id,
            operator_id: data.operator_id,
            region: data.region,
            goods_id: data.goods_id,
            bank_account: data.bank_account,
            bank_deposit: data.bank_deposit,
            bank_no: data.bank_no,
            memo: data.memo,
          });
          this.payer_List = data.payer
          this.operatorData = data.operator
          this.deliveryCompanyData = data.company
          this.goodsData = data.goods
          this.i = res.data;
        }
      });
    }
  }
  // /**转出优化类型 */
  // getSkxtypeForm(data) {
  //   data.forEach(ele => {
  //     if (ele.value === 2) {
  //       ele.nzDisabled = true
  //     }
  //   });
  //   return data
  // }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    value.apply_at = format(value.apply_at, 'YYYY-MM-DD')
    if (this.record.id > 0) {
      this._sgRecognitionService.editTkApply(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._sgRecognitionService.addTkApply(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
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

  //所属公司回调
  sysCompanyChange(value) {
    this.payerListConfig.params['sys_company_id'] = value;
    this.goodsDataConfig.params['sys_company_id'] = value;
    this.validateForm.patchValue({
      payer_id: null,
    });
    this.payer_List = []
  }
}
