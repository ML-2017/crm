import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-marketing-salereq-edit-flow-state',
  templateUrl: './edit-flow-state.component.html',
})
export class MarketingSalereqEditFlowStateComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '主单ID', readOnly: true },
      flow_status: { type: 'string', title: '流程步骤', enum: this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'] },
      state: { type: 'string', title: '发货状态', enum: this.cacheService.getNone('ddl')['SALE_REQ.STATE'] },
    },
    required: ['ids', 'flow_status'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'textarea',
      autosize: { minRows: 6, maxRows: 8 },
    },
    $flow_status: {
      placeholder: '请选择流程步骤',
      widget: 'select',
      allowClear: true,
    },
    $state: {
      placeholder: '请选择发货状态',
      widget: 'select',
      allowClear: true,
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any) {
    this._salereqService.editFlowState(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
