import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DiscountService } from '../../../../service/discount.service';
import { SFSchemaEnumType } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { TicketDiscountDtlForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-discount-sum-edit-dtl',
  templateUrl: './edit-dtl.component.html',
})
export class DiscountSumEditDtlComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;
  /** 类型数据 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TICKET_DISCOUNT.DTL.TYPE'];

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private fb: FormBuilder,
    private _discountService: DiscountService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      type: [ null, [ Validators.required ] ], // 类型
      amount: [ null, [ Validators.required ] ], // 金额
      memo: [ null ], // 备注
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._discountService.viewDtl(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        const data = this.i = res.data;
        this.validateForm.patchValue({
          type: data.type,
          amount: data.amount,
          memo: data.memo,
        });
      }
    });
    }
  }

  /**
   * 类型值变更回调
   * @param {number} value 变更后的值
   */
  typeChange(value: number): void {}

  /** 表单提交 */
  submitForm(value: TicketDiscountDtlForm) {
    // 拼装主单ID
    value['ticket_discount_id'] = this.deepGet(this.i, 'ticket_discount_id');
    if (this.record.id > 0) {
      this._discountService.editDtl(this.deepGet(this.record, 'id'), value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._discountService.addDtl(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
