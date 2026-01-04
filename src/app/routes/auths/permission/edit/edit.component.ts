import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { PermissionService } from '../../../../service/permission.service';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-permission-edit',
  templateUrl: './edit.component.html',
})
export class PermissionEditComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: {type: 'string', title: '标识', maxLength: 130},
      display_name: {type: 'string', title: '名称', maxLength: 50},
      category_id: {
        type: 'string',
        title: '分类',
        default: null,
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择权限分类',
          asyncData: () => this._permissionCate.getPermissionCategoriesOptions(),
        }
      },
    },
    required: ['name', 'display_name'],
  };
  ui: SFUISchema = {
    '*': {
      grid: {span: 24},
    },
    $name: {
      placeholder: '请输入权限标识',
    },
    $display_name: {
      placeholder: '请选择权限名称',
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _permissionCate: PermissionService,
    private _injector: Injector,
    public http: _HttpClient,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._permissionCate.viewPermission(this.record.id)
          .subscribe((res) => {
            this.i = res.data;
          });
    }
  }

  save(value: any) {
    if (this.record.id > 0) {
      const params = { name: value.name, display_name: value.display_name, category_id: value.category_id };
      this._permissionCate.savePermission(this.record.id, params).subscribe(res => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._permissionCate.addPermission(value).subscribe(res => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  getSelectCategories() {
    return this.http.get(`/permission_category/select`);
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
