import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { deptSettingForm } from '../../../../interface/from.interface';
import { OrganizationService } from '../../../../service/organization.service';

@Component({
  selector: 'app-system-dept-setting-edit',
  templateUrl: './edit.component.html',
})
export class SystemDeptSettingEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      display_name: { type: 'string', title: '名称' },
      dept_ids: { type: 'string', title: '部门' },
    },
    required: ['display_name', 'dept_ids',],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $display_name: {
      placeholder: '请输入名称'
    },
    $dept_ids: {
      placeholder: '请选择部门',
      widget: 'select',
      showSearch: true,
      mode: 'multiple',
      asyncData: () => {
        return this.organizationService.deptSelect();
      },
    },
  };

  constructor(
    private _inject: Injector,
    private modal: NzModalRef,
    public organizationService: OrganizationService
  ) {
    super(_inject);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.organizationService.viewDeptSetting(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = {
            id: res.data.id,
            display_name: res.data.display_name,
            dept_ids: res.data.depts.map(m => m.id),
          }
        }
      });
    }
  }

  save(value: deptSettingForm) {
    if (this.record.id > 0) {
      this.organizationService.editDeptSetting(this.record.id, value).subscribe((res) => {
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
