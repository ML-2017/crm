import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { terminalConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-terminal-manage-add-terminal',
  templateUrl: './add-terminal.component.html',
})
export class MainDataTerminalManageAddTerminalComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  selecteList: any[] = [];
  mainRecord: any = {};
  schema: SFSchema = {
    properties: {
      terminal_id: { type: 'string', title: '终端' },
    },
    required: ['terminal_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 80,
      grid: { span: 24 },
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig({ params: { disabled: 0 } }, 'checkbox'),
      change: (item) => {
        this.selecteList = item;
      },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  save() {
    this.modal.close(this.selecteList);
  }

  close() {
    this.modal.destroy();
  }
}
