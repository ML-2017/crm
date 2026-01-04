import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { UserService } from '../../../../service/user.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-user-bind-js-dept',
  templateUrl: './bind-js-dept.component.html',
})
export class UserBindJsDeptComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any = {};
  schema: SFSchema = {
    properties: {
      dept_ids: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
    },
    required: [],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $dept_ids: {
      widget: 'fs-tree-select',
      placeholder: '选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
      multiple: true,
      checkable: true,
      allowClear: true,
    },
  };

  constructor(
    private modal: NzModalRef,
    private _userService: UserService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._userService.getUser(this.record.id).pipe(
        map(m => {
          m.data['dept_ids'] = m.data.js_depts.map(m => m.id);
          return m;
        })
      ).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any): void {
    this._userService.bindJSDepts(this.record.id, value['dept_ids']).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
