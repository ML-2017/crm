import { Component, OnInit } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { PermissionService } from '../../../../service/permission.service';

@Component({
  selector: 'app-permission-categories-edit',
  templateUrl: './edit.component.html',
})
export class PermissionCategoriesEditComponent implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '名称' },
      description: { type: 'string', title: '描述', maxLength: 25 },
    },
    required: ['name', 'description'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请输入名称',
    },
    $description: {
      widget: 'textarea',
      placeholder: '描述文字, 限25字',
    },
  };

  constructor(
    private modal: NzModalRef,
    private msgSrv: NzMessageService,
    private _permissionCate: PermissionService,
  ) {}

  ngOnInit(): void {
    if (this.record.id > 0)
    this.i = { name: this.record.name, description: this.record.description };
  }

  add(value): void {
    this._permissionCate.addCatetory(value).subscribe(res => {
      this.modal.close(true);
    });
  }

  save(value: any): void {
    this._permissionCate.saveCatetory(this.record.id, value).subscribe(res => {
      this.modal.close(true);
    });
  }

  close() {
    this.modal.destroy();
  }
}
