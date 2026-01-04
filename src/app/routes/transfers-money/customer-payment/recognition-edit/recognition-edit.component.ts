import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { head, merge } from 'lodash';
import { ufCustomerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-transfers-money-customer-payment-recognition-edit',
  templateUrl: './recognition-edit.component.html',
})
export class TransfersMoneyCustomerPaymentRecognitionEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 类型(dh|cd) */
  type: 'dh' | 'cd';
  /** 款项编号 */
  ids: number[] | string[];
  fromItemKeys: string[] = ['sys_company_id'];

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '款项编号' },
      type: { type: 'string', title: '到款方式', readOnly: true },
      operator_id: { type: 'string', title: '业务员' },
      region: { type: 'string', title: '代理区域' },
      hk_date: { type: 'string', title: '汇款日期', default: new Date() },
      bank: { type: 'string', title: '汇入行' },
      amount_tg: { type: 'number', title: '推广保证金', default: 0 },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'type',
      'ccuscode',
      'ccusname',
      'operator_id',
      'region',
      'hk_date',
      'bank',
      'memo',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'text',
      placeholder: '请填写款项编号',
    },
    $type: {
      hidden: true,
      placeholder: '请选择款项类型',
    },
    $operator_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      config: ufCustomerConfig({attr: 'operator', params: {user_id: this.deepGet(this.settingsService, 'user.id')}}),
    },
    $region: {
      placeholder: '请填写代理区域',
    },
    $hk_date: {
      widget: 'date',
      placeholder: '请选择汇款日期',
    },
    $bank: {
      placeholder: '请填写汇入行',
    },
    $amount_tg: {
      hidden: true,
      placeholder: '请填写推广保证金',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _transfersService: TransfersService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$operator_id.config.params = {
      sys_company_id: this.i.sys_company_id,
    }
    this.schema.properties.ids.default = this.ids.join(',');
    this.schema.properties.type.default = this.type;
  }

  save(value: any): void {
    value = this.filterAttribute(merge({}, value, {ids: this.ids, sys_company_id: this.i.sys_company_id}));
    this._transfersService.kdkBatchAdd(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close(): void {
    this.modal.destroy();
  }
}
