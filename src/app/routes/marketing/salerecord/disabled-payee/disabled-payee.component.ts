import { Component, OnInit, Injector } from '@angular/core';
import { of, from } from 'rxjs';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { isNum } from '../../../../utils/form-validator';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-disabled-payee',
  templateUrl: './disabled-payee.component.html',
})
export class MarketingSalerecordDisabledPayeeComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '收款人姓名' },
      bank_account: { type: 'string', title: '银行账号' },
      memo: { type: 'string', title: '备注' },
      status: { type: 'string', title: '状态', default: 0 },
    },
    required: ['name', 'bank_account', 'status'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写收款人姓名',
    },
    $bank_account: {
      placeholder: '请填写银行账号',
      validator: (value: string) => {
        return isNum(value);
      }
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $status: {
      widget: 'radio',
      asyncData: () => {
        return of([
          { label: '禁用', value: 0 },
          { label: '启用', value: 1 },
        ]);
      },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any) {
    this._saleRecordService.disabledPayee(value).subscribe(res => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
