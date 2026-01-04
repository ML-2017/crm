import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { FlowService } from '../../../../service/flow.service';
import { FlowForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-approval-stream-edit',
  templateUrl: './edit.component.html',
})
export class ApprovalStreamEditComponent implements OnInit {
  record: any = {};
  i: any;
  /** 字符串 */
  chars: string = 'Modules\\SaleRequest\\Entities\\SaleRequest';
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '标题' },
      desc: { type: 'string', title: '描述' },
      type: { type: 'string', title: '类名', default: this.chars },
    },
    required: ['title', 'desc', 'type'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写流程标题',
    },
    $desc: {
      placeholder: '请填写流程描述',
    },
    $detypescription: {
      placeholder: '请填写类名',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _flowService: FlowService,
  ) {}

  ngOnInit(): void {
    if (this.record.id > 0)
    this._flowService.view(this.record.id).subscribe(res => (this.i = res.data));
  }

  save(value: FlowForm) {
    if (this.record.id > 0) {
      this._flowService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.add(value).subscribe(res => {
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
