import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { UserService } from '../../../../service/user.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-user-bind-order-dept',
  templateUrl: './bind-order-dept.component.html',
})
export class UserBindOrderDeptComponent extends BaseForm implements OnInit {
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
      spanLabelFixed: 60,
      grid: { span: 24 },
    },
    $dept_ids: {
      widget: 'fs-tree-select',
      placeholder: '请选择部门',
      multiple: true,
      defaultExpandAll: true,
      checkable: true,
      allowClear: true,
      dropdownStyle: {'height': '50vh', 'overflow-y': 'auto'},
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _userService: UserService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._userService.view(this.record.id).pipe(
        map((m) => {
          m.data.dept_ids = m.data.assist_depts.map(v => v.id);
          return m;
        })
      ).subscribe((res) => {
        this.i = res.data;
      });
    }
  }

  save(value: {dept_ids: number[]}) {
    this._userService.bindOrderDept(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
