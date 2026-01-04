import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { editBctchTaskTerminalRatForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-settlement-jc-client-task-edit-batch',
  templateUrl: './edit-batch.component.html',
})
export class SettlementApplyJcClientTaskEditBatchComponent extends BaseForm
  implements OnInit {
  record: any = {};
  mainData: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      rat: { type: 'number', title: '变更为系数', minimum: 0, maximum: 1 },
    },
    required: [
      'rat',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $rat: {
      precision: 4,
      placeholder: '未达量JS系数',
    },
  };

  constructor(
    private modal: NzModalRef,
    public _settlementJcService: SettlementJcService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  save(value: editBctchTaskTerminalRatForm) {
    if (value.ids.length > 0) delete value.task_goods_id;
    this._settlementJcService.editBctchTaskTerminalRat(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }
  close() {
    this.modal.destroy();
  }
}
