import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SettlementMergeForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { SettlementApplyService } from 'app/service/settlement.service';


@Component({
  selector: 'app-settlement-payee-edit-merge',
  templateUrl: './edit-merge.component.html',
})
export class SettlementPayeeEditMergeComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;

  /** 明细列表 */
  payeeList: any[] = [];

  constructor(
    private modal: NzModalRef,
    private _seetlementApplyService: SettlementApplyService,
    private fb: FormBuilder,
    private _injector: Injector,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      ids: [null],
      tax_rate: [0, [Validators.required]],//税率
      tax_rate_type: [1, [Validators.required]],//计算方式
      round_amount: [null, [Validators.required]],// 取整金额
      estimate_amount: [null, [Validators.required]]//预计付款金额
    });

    this.validateForm.controls['tax_rate'].valueChanges.subscribe((rate) => {
      this.setAmountCalculation(rate);
    })

  }

  ngOnInit(): void {
    if (this.record && this.record.total_amount) {
      this.setAmountCalculation();
    }
  }

  /**
   * 提交表单
   * @param {SettlementMergeForm} value
   */
  submitForm(value: SettlementMergeForm): void {
    value.ids = this.record.ids;
    delete value.estimate_amount;
    this._seetlementApplyService.mergeAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  /**
   * 切换税率类型
   * 【乘以税率】公式 = 付款金额 *（1+税率）
   * 【除以税率】公式 = 付款金额 /（1-税率）
   *  @param {number} value 税率类型
   */
  onRateTypeChange(value: number): void {
    this.setAmountCalculation();
  }

  /**
   * 计算
   *@param {number} rate 税率（因为是% 所以需要乘以0.01）
   */
  setAmountCalculation(rate?:number): void {
    let _rate = rate || this.validateForm.value.tax_rate || 0;
    const type = this.validateForm.value.tax_rate_type || 1;

    _rate = _rate * 0.01; //因为是% 所以需要乘以0.01
    
    let estimate_amount: number = 0;
    if (type == 1) {
      //乘以税率
      estimate_amount = this.record.total_amount * (1 + _rate)
    } else {
      // 除以税率
      estimate_amount = (1 - _rate) == 0 ? 0 : this.record.total_amount / (1 - _rate)
    }
    //保留4位小数
    estimate_amount = Number(estimate_amount.toFixed(4));

    this.validateForm.get('estimate_amount').setValue(estimate_amount);
    this.validateForm.get('round_amount').setValue(estimate_amount);
  }

  /**
   * 关闭id
   * @param {SettlementMergeForm} id
   */
  onCloseId(id, index:number): void {
    this.record.ids.splice(index, 1);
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
