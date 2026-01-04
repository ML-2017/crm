import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowProcessForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-approval-stream-step',
  templateUrl: './step.component.html',
})
export class ApprovalStreamStepComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  // 主表ID
  flow_id: number;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '标题' },
      prev_process_id: { type: 'number', title: '上一步ID', minimum: 0 },
      user_type: { type: 'string', title: '用户类型', enum: this.cacheService.getNone('ddl')['FLOW.USER_TYPE'] },
      users: { type: 'string', title: '指定用户' },
      desc: { type: 'string', title: '描述' },
      enter_condition: { type: 'string', title: '进入规则' },
    },
    required: ['title', 'prev_process_id', 'user_type'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写标题',
    },
    $prev_process_id: {
      placeholder: '请填写上一步ID'
    },
    $user_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择用户类型',
    },
    $users: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: <selectModal>{
        url: '/user/list',
        attr: 'users',
        columns: [
          {
            type: 'checkbox',
            title: 'ID',
            index: 'id',
          },
          {
            title: '用户名',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
        ],
        showTags: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '用户名',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
        ],
      },
      visibleIf: {
        user_type: (value: any) => {
          return value === 2;
        }
      }
    },
    $desc: {
      placeholder: '请填写上一步ID',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $enter_condition: {
      placeholder: '请填写上一步ID',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
      this._flowService.viewProcess(this.record.id).subscribe(res => (this.i = res.data));
  }

  save(value: FlowProcessForm) {
    value = Object.assign({ flow_id: this.flow_id }, value);
    if (this.record.id > 0) {
      this._flowService.editProcess(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addProcess(value).subscribe(res => {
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
