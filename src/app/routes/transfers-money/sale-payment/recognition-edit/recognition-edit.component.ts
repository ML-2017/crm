import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { merge } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { isNum } from '../../../../utils/form-validator';

@Component({
  selector: 'app-transfers-money-sale-payment-edit',
  templateUrl: './recognition-edit.component.html',
})
export class TransfersMoneySalePaymentEditComponent extends BaseForm implements OnInit {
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
      bank_account: { type: 'string', title: '开户名' },
      bank_deposit: { type: 'string', title: '开户行' },
      bank_no: { type: 'string', title: '银行账号' },
      memo: {type: 'string', title: '付款原因' },
    },
    required: [
      'ids',
      'dk_type',
      'bank_deposit',
      'bank_account',
      'bank_no',
      'memo',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'text',
      placeholder: '请填写款项编号',
    },
    $type: {
      hidden: true,
      placeholder: '请选择到款方式',
    },
    $bank_deposit: {
      placeholder: '请填写开户行',
    },
    $bank_account: {
      placeholder: '请填写开户名',
    },
    $bank_no: {
      placeholder: '请填写银行账号',
      validator: (value: string) => {
        return isNum(value);
      }
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请输入备注',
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
    this.schema.properties.ids.default = this.ids.join(',');
    this.schema.properties.type.default = this.type;
  }

  save(value: any) {
    value = this.filterAttribute(merge({}, value, {ids: this.ids, sys_company_id: this.i.sys_company_id}));
    this._transfersService.yfkBatchAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
