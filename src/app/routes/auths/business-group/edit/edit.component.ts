import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { NccService } from '../../../../service/ncc.service';

@Component({
  selector: 'app-auths-business-group-edit',
  templateUrl: './edit.component.html',
})
export class AuthsBusinessGroupEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      parent_id: { type: 'string', title: '上级事业群' },
      name: { type: 'string', title: '事业群名称' },
    },
    required: ['name'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $parent_id: {
      placeholder: '请选择上级事业群',
      widget: 'tree-select',
      defaultExpandAll: true,
      allowClear: true,
      dropdownStyle: { height: '60vh', 'overflow-y': 'auto' },
      asyncData: () => {
        return this._businessGroup.getTreeOptions();
      },
    },
    $name: {
      placeholder: '请填写事业群名称',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public nccService: NccService,
    public _businessGroup: BusinessGroupService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.key > 0) {
      this._businessGroup.deptView(this.record.key).subscribe((res) => {
        const { data } = res;
        if (res.code === 0) {
          this.i = {
            parent_id: data.parent_id,
            name: data.name,
          }
        }
      });
    }
  }

  save(value: any) {
    if (this.record.key) {
      this._businessGroup.edit(this.record.key, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._businessGroup.add(value).subscribe((res) => {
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
