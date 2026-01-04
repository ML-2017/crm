import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first } from 'lodash';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SettleMentApplyFrom } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';

@Component({
  selector: 'app-settlement-account-affirm-cost',
  templateUrl: './affirm-cost.component.html',
})
export class SettlementAccountAffirmCostComponent extends BaseForm implements OnInit {
  record: any = {};
  restParams: any = {};
  restNum: Number = 0
  statementAccountJsAmountTotal: number = 0;
  validateForm: FormGroup;
  /** 费用形式选择项 */
  fyTypeData: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'].filter(option => option.value !== 2 && option.value !== 4);
  /** 杂费扣除方式 */
  zdzfTypeData: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.ZDZF_TYPE'];
  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private msg: NzMessageService,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      fy_type: [null, [Validators.required]], // 费用形式
      fy_kd: [0, [Validators.required]], // 费用形式扣点
      zdzf_type: [null, [Validators.required]], // 杂费扣除方式
      zdzf_kd: [0, [Validators.required]], // 杂费扣点
      js_total: [0], // 本单金额
      fee_gl: [0], // 管理费
      bc_amount: [0], // 补充金额
      rest_history_total: [0], // 历史尾款
      payable_history_total: [0], // 可付历史尾款
      summary_total: [0], // 最终金额
      round_total: [0], // 结算金额取整
      pay_total: [0], // 共付金额
      rest_total: [0], // 本单尾款
      entry_rest_total: [0], // 本单入账尾款
      pay_reason: [null], // 付款原因
      memo: [null], // 备注
    });
  }

  ngOnInit(): void {
    console.log()
    this._settlementApplyService.queryRestBalance(this.restParams).subscribe((res) => {
      if (res.code === 0) {
        let data: any = res.data
        this.restNum = data.amount ? data.amount : 0
      }
    });
  }

  /** 费用形式下拉框选项变化 */
  fyType(value): void {
    let itaxrate = this.record[0].itaxrate;
    const kd = first(this.fyTypeData.filter(v => v.value == value));
    this.validateForm.get('fy_kd').setValue(kd.extra_value);
    const rest_total = this.validateForm.get('rest_total').value;
    if (rest_total !== undefined) {
      // 计算本单尾款并四舍五入取整
      const entry_rest_total = Math.round(rest_total / (1 - kd.extra_value / 100));
      this.validateForm.get('entry_rest_total').setValue(entry_rest_total);
    }
    const rest_history_total = this.validateForm.get('rest_history_total').value;
    if (rest_history_total !== undefined) {
      // 计算可付历史尾款并四舍五入取整
      const payable_history_total = Math.round(rest_history_total * (1 - kd.extra_value / 100));
      this.validateForm.get('payable_history_total').setValue(payable_history_total);
    }
    if (value != 7 || value != 8) {
      let js_total = parseFloat((this.statementAccountJsAmountTotal * (1 - itaxrate / 100) * (1 - kd.extra_value / 100)).toFixed(2));
      this.validateForm.get('js_total').setValue(js_total);
      this.validateForm.get('pay_total').setValue(js_total);
      this.calculateSummaryTotal();
    } else {
      //本单金额*(1-费用形式扣点)
      let js_total = parseFloat((this.statementAccountJsAmountTotal * (1 - kd.extra_value / 100)).toFixed(2));
      this.validateForm.get('js_total').setValue(js_total);
      this.validateForm.get('pay_total').setValue(js_total);
      this.calculateSummaryTotal();
    }
  }

  /** 杂费扣除方式 */
  zdzfType(value): void {
    const kd = first(this.zdzfTypeData.filter(v => v.value == value));
    this.validateForm.get('zdzf_kd').setValue(kd.extra_value);
    if (value == 3) {
      this.validateForm.patchValue({
        zdzf_kd: 0,
      });
    }
  }

  /** 计算最终金额 */
  calculateSummaryTotal(): void {
    const js_total = this.validateForm.get('js_total').value;
    const bc_amount = this.validateForm.get('bc_amount').value;
    const fee_gl = this.validateForm.get('fee_gl').value;
    const payable_history_total = this.validateForm.get('payable_history_total').value;
    const summary_total = Math.round(js_total + bc_amount + payable_history_total - fee_gl);
    this.validateForm.get('summary_total').setValue(summary_total);
    this.calculateRestTotal();
  }

  /** 计算共付金额 */
  calculatePayTotal(): void {
    const round_total = this.validateForm.get('round_total').value; //取整金额
    this.validateForm.get('pay_total').setValue(round_total);
    this.calculateRestTotal();

  }

  /** 计算本单尾款&本单入账尾款 */
  calculateRestTotal(): void {
    const summary_total = this.validateForm.get('summary_total').value;
    const pay_total = this.validateForm.get('pay_total').value;
    const rest_total = Math.round(summary_total - pay_total);
    const fy_kd = this.validateForm.get('fy_kd').value;
    if (rest_total !== undefined && fy_kd !== undefined) {
      // 计算本单入账尾款并四舍五入取整
      const entry_rest_total = Math.round(rest_total / (1 - fy_kd / 100));
      this.validateForm.get('entry_rest_total').setValue(entry_rest_total);
    }
    this.validateForm.get('rest_total').setValue(rest_total);
  }

  /**计算历史尾款*可付历史尾款 */
  calculateRestHistoryTotal(): void {
    const rest_history_total = this.validateForm.get('rest_history_total').value;
    if (rest_history_total > this.restNum) {
      this.validateForm.get('rest_history_total').setValue(0);
      this.msg.info(`当前历史尾款使用不能超过${this.restNum}！`);
      return;
    }
    const fy_kd = this.validateForm.get('fy_kd').value;
    if (rest_history_total !== undefined && fy_kd !== undefined) {
      // 计算可付历史尾款并四舍五入取整
      const payable_history_total = Math.round(rest_history_total * (1 - fy_kd / 100));
      this.validateForm.get('payable_history_total').setValue(payable_history_total);
    }
  }

  unifyCalculate(): void {
    const rest_history_total = this.validateForm.get('rest_history_total').value;
    const rest_total = this.validateForm.get('rest_total').value;
    const fy_kd = this.validateForm.get('fy_kd').value;
    if (rest_total !== undefined && fy_kd !== undefined) {
      // 计算本单入账尾款并四舍五入取整
      const entry_rest_total = Math.round(rest_total / (1 - fy_kd / 100));
      this.validateForm.get('entry_rest_total').setValue(entry_rest_total);
    }
    if (rest_history_total !== undefined && fy_kd !== undefined) {
      // 计算可付历史尾款并四舍五入取整
      const payable_history_total = Math.round(rest_history_total * (1 - fy_kd / 100));
      this.validateForm.get('payable_history_total').setValue(payable_history_total);
    }
    let itaxrate = this.record[0].itaxrate;
    const extra_value = this.validateForm.get('fy_kd').value;
    const fy_type = this.validateForm.get('fy_type').value;

    if (fy_type != 7 || fy_type != 8) {
      let js_total = parseFloat((this.statementAccountJsAmountTotal * (1 - itaxrate / 100) * (1 - extra_value / 100)).toFixed(2));
      this.validateForm.get('js_total').setValue(js_total);
      this.validateForm.get('pay_total').setValue(js_total);
      this.calculateSummaryTotal();
    } else {
      //本单金额*(1-费用形式扣点)
      let js_total = parseFloat((this.statementAccountJsAmountTotal * (1 - extra_value / 100)).toFixed(2));
      this.validateForm.get('js_total').setValue(js_total);
      this.validateForm.get('pay_total').setValue(js_total);
      this.calculateSummaryTotal();
    }
  }

  /**
   * 提交表单
   * @param {SettleMentApplyFrom} value
   */
  submitForm(value: SettleMentApplyFrom): void { }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    this.validateForm.reset();
  }
}
