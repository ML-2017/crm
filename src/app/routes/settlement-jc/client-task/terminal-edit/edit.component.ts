import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import {
  terminalConfig,
  centralizedProcurementConfig
} from '../../../../selects/index.select';
import { centralizedProcurementTaskTerminalForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-settlement-jc-client-task-terminal-edit',
  templateUrl: './edit.component.html',
  styles: [`
  .months {
    margin-top: 20px;
  }
  .months th {
    text-align: center;
  }
  .months td {
    text-align: center;
    padding: 0px !important;
  }
  ::ng-deep .months .ant-input-number-handler-wrap {
    display: none !important;
  }
  ::ng-deep .months .ant-input-number {
    border: none;
    background-color: transparent;
  }
  ::ng-deep .months .ant-input-number .ant-input-number-input {
    text-align: center;
  }
`],
})
export class SettlementApplyJcClientTaskTerminalEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {};
  mMainData: any = {};
  type: string
  isTransfer: false
  validateForm: FormGroup;
  i: any;
  isCopy: boolean = false
  /** 医院 */
  hospitalData: any
  /** 医院选择 */
  terminalConfig: selectModal = terminalConfig({ params: {} });
  /** 医院 */
  centralizedProcurementData: any
  /** 任务表选择 */
  centralizedProcurementConfig: selectModal = centralizedProcurementConfig({ attr: 'task', params: {} });
  /** 月份数据 */
  month_dataInit = this.initMonthData;
  /** 月份数据 */
  month_data: any = this.initMonthData;
  monthNum = 0
  /** 月份字段 */
  monthFieldsInIt: string[] = [
    'month_1',
    'month_2',
    'month_3',
    'month_4',
    'month_5',
    'month_6',
    'month_7',
    'month_8',
    'month_9',
    'month_10',
    'month_11',
    'month_12'
  ];
  /** 月份字段 */
  monthFields: string[] = [
    'month_1',
    'month_2',
    'month_3',
    'month_4',
    'month_5',
    'month_6',
    'month_7',
    'month_8',
    'month_9',
    'month_10',
    'month_11',
    'month_12'
  ];
  //月份差
  monthsApart = 12
  currennt_sales_total = 0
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
      hospital_id: [null, [Validators.required]],
      effective_month: [null, [Validators.required]],
      validated_month: [null, [Validators.required]],
      bond: [null, [Validators.required]],
      basis_sales_volume: [null, [Validators.required]],
      promotion_sales_volume: [null, [Validators.required]],
      sales_total: [null, [Validators.required]],
      rat: [null, [Validators.required]],
      task_id: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.isTransfer) {
      this.validateForm.get('task_id').setValidators([Validators.required]);
    } else {
      this.validateForm.get('task_id').clearValidators();
    }
    this.validateForm.get('task_id').updateValueAndValidity();
    this.terminalConfig.params.sys_company_id = this.mMainData.sys_company_id;
    if (this.record.id > 0) {
      // this.monthData = []
      this._settlementJcService.viewTaskTerminal(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            hospital_id: res.data.hospital_id,
            effective_month: res.data.effective_month,
            validated_month: res.data.validated_month,
            bond: res.data.bond,
            basis_sales_volume: res.data.basis_sales_volume,
            promotion_sales_volume: res.data.promotion_sales_volume,
            sales_total: res.data.sales_total,
            rat: res.data.rat,
          });
          this.currennt_sales_total = res.data.sales_total
          this.hospitalData = res.data.hospital
          this.month_data.month_1 = res.data.month_1
          this.month_data.month_2 = res.data.month_2
          this.month_data.month_3 = res.data.month_3
          this.month_data.month_4 = res.data.month_4
          this.month_data.month_5 = res.data.month_5
          this.month_data.month_6 = res.data.month_6
          this.month_data.month_7 = res.data.month_7
          this.month_data.month_8 = res.data.month_8
          this.month_data.month_9 = res.data.month_9
          this.month_data.month_10 = res.data.month_10
          this.month_data.month_11 = res.data.month_11
          this.month_data.month_12 = res.data.month_12
          let month_dataInit = JSON.parse(JSON.stringify(this.month_data))
          this.monthNum = eval(Object.values(this.month_data).join("+"));
          this.monthsApart = this.getMonthDifference(new Date(res.data.effective_month), new Date(res.data.validated_month))
          this.monthFields = this.monthFieldsInIt.slice(0, this.monthsApart);
          this.month_data = this.sliceObject(month_dataInit, this.monthsApart)
          this.centralizedProcurementConfig.params.forbid_hospital_id = res.data.hospital_id
          this.centralizedProcurementConfig.params.goods_id = res.data.task_goods.goods_id
          this.centralizedProcurementConfig.params.creator_id = this.mainData.creator_id;
          this.centralizedProcurementConfig.params.forbid_promoter_id = res.data.task.promoter_id
          this.centralizedProcurementConfig.params.status = 1
          this.centralizedProcurementConfig.params.flow_process = 99999
          this.i = res.data;
        }
      });
    }
  }

  //计算和计量
  calculateSalesTotal() {
    let formData = this.validateForm.getRawValue();
    if (formData.basis_sales_volume >= 0 && formData.promotion_sales_volume >= 0) {
      this.currennt_sales_total = formData.basis_sales_volume + formData.promotion_sales_volume
      if (formData.basis_sales_volume + formData.promotion_sales_volume < 12) {
        this._message.info('合计量必须大于等于12盒,请重新输入基础销量或推广增量~');
        this.validateForm.patchValue({
          sales_total: 0
        });
        return
      }
      this.validateForm.patchValue({
        sales_total: formData.basis_sales_volume + formData.promotion_sales_volume
      });
    }
  }
  /**
   * 月份控件输入值格式化
   * @param {number} value
   */
  monthFormatter(value: number | ''): number {
    return value !== '' ? parseInt(String(value)) : 0;
  }
  //均分
  average() {
    let sales_total = this.validateForm.getRawValue().sales_total;
    this.month_data = this.distributeQuantity(sales_total)
    this.monthNum = eval(Object.values(this.month_data).join("+"));

  }
  //均分方法
  distributeQuantity(sales_total) {
    let total_quantity = sales_total; // 均分前的数量
    let avg_quantity = Math.round(total_quantity / this.monthsApart); // 平均分配到每个月的数量

    let month_data = JSON.parse(JSON.stringify(this.month_data))
    for (let key in month_data) {
      month_data[key] = avg_quantity;
    }
    // 获取对象的所有键（属性）
    let keys = Object.keys(month_data);

    // 获取最后一个键（属性）
    let lastKey = keys[keys.length - 1];

    // 给最后一个元素赋值
    month_data[lastKey] += total_quantity - (avg_quantity * this.monthsApart);
    // // 在第12个月做加减，以使12个月加起来等于均分前的数量
    // month_data.month_12 += total_quantity - (avg_quantity * this.monthsApart);

    return month_data;
  }

  //失效日期
  dataChange(type) {
    let data = JSON.parse(JSON.stringify(this.validateForm.getRawValue()))
    let main_effective_month = new Date(this.mMainData.effective_month)
    let main_validated_month = new Date(this.mMainData.validated_month)
    let effective_month = data.effective_month ? new Date(format(data.effective_month, 'YYYY-MM')) : null
    let validated_month = data.validated_month ? new Date(format(data.validated_month, 'YYYY-MM')) : null
    if (type == 'effective_month') {
      if (effective_month > main_validated_month || effective_month < main_effective_month) {
        this._message.info('请在可选月份范围内选择~');
        this.validateForm.patchValue({
          effective_month: main_effective_month
        });
        return
      }
    } else {
      if (validated_month > main_validated_month || validated_month < main_effective_month) {
        this._message.info('请在可选月份范围内选择~');
        this.validateForm.patchValue({
          validated_month: main_validated_month
        });
        return
      }
    }
    if (effective_month && validated_month) {
      if (validated_month < effective_month) {
        this._message.info('失效月度不能小于生效月度~');
        this.validateForm.patchValue({
          validated_month: main_validated_month
        });
      } else {
        this.monthsApart = this.getMonthDifference(effective_month, validated_month)
        this.monthFields = this.monthFieldsInIt.slice(0, this.monthsApart);
        this.month_data = this.sliceObject(this.month_dataInit, this.monthsApart)
      }

    }
  }

  //两个月份差
  getMonthDifference(date1, date2) {
    var monthsApart = (date2.getFullYear() - date1.getFullYear()) * 12;
    monthsApart += date2.getMonth() - date1.getMonth();
    return monthsApart + 1;
  }

  sliceObject(obj, num) {
    const keys = Object.keys(obj).slice(0, num);
    // 创建新的对象
    const newObject = {};
    keys.forEach(key => {
      newObject[key] = obj[key];
    });
    return newObject;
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
   * @param {centralizedProcurementTaskTerminalForm} value
   */
  submitForm(value: centralizedProcurementTaskTerminalForm): void {
    let data = JSON.parse(JSON.stringify(value))
    data.monthList = this.month_data
    data.task_goods_id = this.mainData.id
    data.effective_month = format(data.effective_month, 'YYYY-MM') + '-01'
    data.validated_month = this.getLastDayOfRandomMonth(format(data.validated_month, 'YYYY-MM'))

    if (this.record.id > 0) {
      if (this.isTransfer) {
        this._settlementJcService
          .task_terminalTransfer(this.record.id, data)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      } else {
        this._settlementJcService
          .editTaskTerminal(this.record.id, data)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      }
    } else {
      this._settlementJcService.addTaskTerminal(data).subscribe(res => {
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
   * 初始月份数据
   * @return {any[]}
   */
  get initMonthData() {
    return {
      month_1: 0,
      month_2: 0,
      month_3: 0,
      month_4: 0,
      month_5: 0,
      month_6: 0,
      month_7: 0,
      month_8: 0,
      month_9: 0,
      month_10: 0,
      month_11: 0,
      month_12: 0
    }
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }

  /**
 * 数值改变时回调
 */
  monthModelChange(value, field): void {
    this.month_data[field] = this.monthFormatter(value);
    this.monthNum = eval(Object.values(this.month_data).join("+"));
  }
}
