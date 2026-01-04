import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { join, trim } from 'lodash';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { from } from 'rxjs';

@Component({
  selector: 'app-approval-stream-reset-flow',
  templateUrl: './reset-flow.component.html',
})
export class ApprovalStreamResetFlowComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any = {};
  schema: SFSchema = {
    properties: {
      flow_id: { type: 'string', title: '流程类型' },
      model_ids: { 
        type: 'string', 
        title: '模型ID', 
        description: '1.注意ID只支持数值类型(单个ID中不能包括其他特殊字符), 否则会被过滤掉;<br/>2.多个用(英文)逗号分割,例：15487,566874' 
      },
    },
    required: ['flow_id', 'model_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $flow_id: {
      widget: 'select',
      placeholder: '请选择流程类型',
      allowClear: true,
      asyncData: () => {
        return this._flowService.getFlowList().pipe(
          map((m) => {
            return m.data.map((item) => {
              return {label: item.name, value: item.id};
            })
          }),
        );
      }
    },
    $model_ids: {
      widget: 'textarea',
      placeholder: '请填写数据模型ID',
      autosize: { minRows: 6, maxRows: 15 },
    },
  };

  constructor(
    private _modal: NzModalRef,
    private _modalServer: NzModalService,
    private _injector: Injector,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any) {
    let splitArr = value.model_ids.split(',').map(m => parseInt(trim(m))).filter(v => !!v),
        params = Object.assign({}, value, {model_ids: splitArr});

    this._modalServer.confirm({
      nzTitle: '确认要此操作吗？',
      nzWidth: 340,
      nzBodyStyle: {padding: '24px'},
      nzContent: `此操作将重置<span class="blue">[${join(params.model_ids, ',')}]</span>流程,请谨慎操作.`,
      nzOnOk: () => {
        this._flowService.restFlow(params).subscribe((res) => {
          if(res.code === 0) {
            this.close();
          }
        });
      },
    });
  }

  close() {
    this._modal.destroy();
  }
}
