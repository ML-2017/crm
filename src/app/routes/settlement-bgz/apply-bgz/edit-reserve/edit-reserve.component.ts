import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzModalService } from 'ng-zorro-antd/modal';
import {
  ufCustomerConfig,
} from '../../../../selects/index.select';

@Component({
  selector: 'app-settlement-apply-bgz-edit-reserve',
  templateUrl: './edit-reserve.component.html',
})
export class SettlementApplyBgzEditReserveComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  /** 表单验证 */
  validateForm: FormGroup;
  /** 区域经理 */
  customerData: any;
  ufCustomerConfig: selectModal = ufCustomerConfig({});
  reserve_ticket_discount: number;
  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fb: FormBuilder,
    private modalService: NzModalService,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      reserve_operator_id: [null, [Validators.required]],
      reserve_ticket_discount: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.customerData = this.record.reserve_operator;
      this.reserve_ticket_discount = Number(this.record.reserve_ticket_discount)
      this.validateForm.patchValue({
        reserve_operator_id: this.record.reserve_operator_id,
        reserve_ticket_discount: this.record.reserve_ticket_discount,
      });
    }
    console.log('this.record.reserve_ticket_discount', this.record.reserve_ticket_discount, Number(this.record.reserve_ticket_discount));
    if (Number(this.record.reserve_ticket_discount) > 0) {
      this.validateForm.get('reserve_operator_id').setValidators([Validators.required]);
    } else {
      this.validateForm.get('reserve_operator_id').clearValidators()
    }
    this.validateForm.get('reserve_operator_id').updateValueAndValidity();
  }

  changeDiscount(): void {
    let discount = this.validateForm.get('reserve_ticket_discount').value
    this.reserve_ticket_discount = discount;
    if (discount > 0) {
      this.validateForm.get('reserve_operator_id').setValidators([Validators.required]);
    } else {
      this.validateForm.get('reserve_operator_id').clearValidators()
    }
    this.validateForm.get('reserve_operator_id').updateValueAndValidity();
  }

  /**
   * 保存
   */
  submitForm(value) {
    delete value.id;
    if (value.reserve_ticket_discount > Number(this.record.month_balance)) {
      this.modalService.error({
        nzTitle: '预留票折不可超过本月结算余额，请确认！',
        nzContent: '金额录入完成后，自动将预留票折分摊到明细数据的每一行中！'
      });
      return;
    }
    this._settlementApplyBgzService.editReserveInfo(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }
  close() {
    this.modal.destroy();
  }
}
