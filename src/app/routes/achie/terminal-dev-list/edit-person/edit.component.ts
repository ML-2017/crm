import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { BaseForm } from '../../../base-form';
import { userConfig } from '../../../../selects/index.select';
import { first } from 'lodash';

@Component({
  selector: 'app-achie-terminal-dev-edit-person',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class AchieTerminalDevEditPersonComponent extends BaseForm implements OnInit {
  record: any = {};
  ids: []
  i: any;
  schema: SFSchema = {
    properties: {
      user_id: { type: 'string', title: '责任人' },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept'), readOnly: true },
    },
    required: [

    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $user_id: {
      widget: 'select-modal',
      placeholder: '请选择责任人',
      config: userConfig({ attr: 'user', params: {} }),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/dept_id', this.deepGet(first(item), 'dept_id'));
        }
      }
    },
    $dept_id: {
      widget: 'tree-select',
      showSearch: true,
      placeholder: '请选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
    },
  };

  constructor(
    private modal: NzModalRef,
    public _achieService: AchieService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
  }

  save(value: any) {
    let params = {
      ids: this.ids,
      user_id: value.user_id
    }
    this._achieService.terminalTargetDevChangeUser(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }


  close() {
    this.modal.destroy();
  }
}
