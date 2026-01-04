import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first } from 'lodash';
import { SFSchemaEnumType } from '@delon/form';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-apply-edit-money',
  templateUrl: './edit.component.html',
})
export class SettlementApplyListEditMoneyComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  restNum: Number = 0
  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      money: [null, [Validators.required]],
      supply_money: [null, [Validators.required]],
      sub_money: [null, [Validators.required]],
      history_retainage: [null, [Validators.required]],
      can_pay_history_retainage: [null, [Validators.required]],
      final_amount: [null, [Validators.required]],
      payment: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementJcService.settlementView(this.record.id).subscribe((res) => {
        const data = this.i = res.data;
        if (res.code === 0) {
          this.validateForm.patchValue({
            money: data.money,
            supply_money: data.supply_money,
            sub_money: data.sub_money,
            history_retainage: data.history_retainage,
            can_pay_history_retainage: data.can_pay_history_retainage,
            final_amount: data.final_amount,
            payment: data.payment,
          });
        }
      });
      let params = {
        promoter_id: this.record.promoter_id,
        sys_company_id: this.record.sys_company_id,
        dept_id: this.deepGet(this.record, 'creator.dept_id'),

      }
      this._settlementJcService.getSettlementRest(params).subscribe((res) => {
        if (res.code === 0) {
          let data: any = res.data
          this.restNum = data.amount ? data.amount : 0
        }
      });
    }
  }

  //计算可付历史尾款
  historyRetainageChange() {
    let formData = this.validateForm.getRawValue();
    // 可付历史尾款=历史尾款*（1-费用形式扣点）
    if (formData.history_retainage >= 0) {
      this.validateForm.patchValue({
        can_pay_history_retainage: (formData.history_retainage * (1 - this.record.fy_kd / 100)).toFixed(2)
      });
    }
  }

  //计算可付最终金额
  getFinalAmount() {
    let formData = this.validateForm.getRawValue();
    // 最终金额=(本单金额*(1-发货方式扣点)*(1-费用形式扣点))+补充金额-扣除金额+本单可用历史尾款
    if (formData.money >= 0 && formData.supply_money >= 0 && formData.sub_money >= 0 && formData.can_pay_history_retainage >= 0) {
      let money = Number(formData.money) * (1 - this.record.fy_kd / 100) * (1 - this.record.fh_kd / 100)
      let money2 = Number(formData.supply_money) - Number(formData.sub_money) + Number(formData.can_pay_history_retainage)
      this.validateForm.patchValue({
        final_amount: Math.round(money + money2)
      });
    }
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      this._settlementJcService.settlemenEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  /** 关闭模态框回调 */
  close(e: MouseEvent) {
    e.preventDefault();
    this.modal.destroy();
  }
}
