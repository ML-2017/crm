import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { TerminalPartner } from '../../../../interface/from.interface';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-partner-edit',
  templateUrl: './partner-edit.component.html',
})
export class MarketingSalerecordPartnerEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      operator_name: { type: 'string', title: '实际操作人' },
      operator_phone: { type: 'string', title: '电话', format: 'mobile' },
      settlement_point: { type: 'number', title: '结算点数', minimum: 0 },
    },
    required: ['operator_name', 'operator_phone', 'settlement_point'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $operator_name: {
      placeholder: '请填写实际操作人',
    },
    $operator_phone: {
      placeholder: '请填写电话',
    },
    $settlement_point: {
      placeholder: '请填写结算点数',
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

  save(value: TerminalPartner) {
    this._saleRecordService.bindDetailTerminalPartner(Object.assign({ids: this.deepGet(this.i, 'terminalIds')}, value)).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
