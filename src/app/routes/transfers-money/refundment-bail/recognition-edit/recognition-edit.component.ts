import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { merge } from 'lodash';
import { isNum } from '../../../../utils/form-validator';

@Component({
  selector: 'app-transfers-money-refundment-bail-recognition-edit',
  templateUrl: './recognition-edit.component.html',
})
export class TransfersMoneyRefundmentBailRecognitionEditComponent extends BaseForm implements OnInit {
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
      memo: { type: 'string', title: '转款原因'},
      region: { type: 'string', title: '代理区域'},
      bank_account: { type: 'string', title: '付款单位开户名' },
      bank_deposit: { type: 'string', title: '收款单位开户行' },
      bank_no: { type: 'string', title: '收款单位银行账号' },
    },
    required: [
      'ids', 
      'type',
      'memo', 
      'region', 
      'bank_account', 
      'bank_deposit', 
      'bank_no', 
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 150,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'text',
      placeholder: '请填写款项编号',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $region: {
      placeholder: '请填写代理区域',
    },
    $bank_account: {
      placeholder: '请填写付款单位开户名',
    },
    $bank_deposit: {
      placeholder: '请填写收款单位开户行',
    },
    $bank_no: {
      placeholder: '请填写收款单位银行账户',
      validator: (value: string) => {
        return isNum(value);
      }
    }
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
    this._transfersService.btkBatchAdd(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
