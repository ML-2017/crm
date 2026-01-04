import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { ObtainService } from '../../../../service/obtain.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-basis-evection-change',
  templateUrl: './change.component.html',
})
export class ObtainQuotaChangeComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      payment_days: { type: 'number', title: '原付款期限(天)' },
      new_payment_days: { type: 'number', title: '付款期限(天)' },
      start_date: { type: 'string', title: '回款周期' },
      remark: { type: 'string', title: '备注' },
    },
    required: [
      'new_payment_days'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $payment_days: {
      placeholder: '原付款期限(天)',
      widget: 'text'
    },
    $new_payment_days: {
      placeholder: '付款期限(天)',
    },
    $start_date: {
      placeholder: '请填写回款周期',
      widget: 'text',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $remark: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    public _obtainService: ObtainService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      let initData: any = {}
      initData.payment_days = this.record.payment_days
      initData.start_date = this.record.memo
      this.i = initData;
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._obtainService.changeQuotaDaysLog(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }
  close() {
    this.modal.destroy();
  }
}
