import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-account-batch-edit-point',
  templateUrl: './batch-edit-point.component.html',
})
export class SettlementAccountBatchEditPointComponent extends BaseForm implements OnInit {
  i: any;
  schema: SFSchema = {
    properties: {
      fh_kd: { type: 'string', title: '发货扣点' },
    },
    required: [],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $fh_kd: {
      placeholder: '请填写发货扣点',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _seetlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  save(value: any) {
    let params = {
      ids: value.ids,
      update: { fh_kd: value.fh_kd },
      code: value.code,
      type: 'dtls'
    }
    this._seetlementApplyService.updateSettlementDtlByCode(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
