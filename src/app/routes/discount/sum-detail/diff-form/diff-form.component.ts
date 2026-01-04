import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DiscountService } from '../../../../service/discount.service';

@Component({
  selector: 'app-discount-sum-detail-diff-form',
  templateUrl: './diff-form.component.html',
})
export class DiscountSumDetailDiffFormComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  isDisabled: boolean;
  schema: SFSchema = {
    properties: {
      diff_id: { type: 'string', title: 'ID' },
      balance: { type: 'number', title: '票折金额', readOnly: true },
      amount: { type: 'number', title: '补差金额', mixins: 0 },
      obligate: { type: 'number', title: '预留金额', readOnly: true },
    },
    required: ['diff_id', 'amount'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $diff_id: {
      widget: 'text'
    },
    $balance: {
      placeholder: '请填写票折金额',
    },
    $amount: {
      widget: 'input',
      placeholder: '请填写补差金额',
      change: (value) => {
        if(this.deepGet(this.sf, 'value.balance') - value < 0) {
          this.isDisabled = true;
        } else {
          this.isDisabled = false;
        }
        let num = this.deepGet(this.sf, 'value.balance') - value;
        this.sf.setValue('/obligate', parseFloat(String(num)).toFixed(4));
      }
    },
    $obligate: {
      placeholder: '请填写预留金额',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public discountService: DiscountService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.i = {
      diff_id: this.record.id,
      balance: this.deepGet(this.record, 'source_amount'),
      obligate: this.deepGet(this.record, 'source_amount'),
    };
  }

  save(value: any) {
    this.discountService.ticketDiscountDiffAdd(value).subscribe(res => {
      if(res.code === 0) {
        this.modal.close(true);
      }
      
    });
  }

  close() {
    this.modal.destroy();
  }
}
