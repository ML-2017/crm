import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { deptSettingForm } from '../../../../interface/from.interface';
import { BusinessGroupService } from '../../../../service/business-group.service';

@Component({
  selector: 'app-system-business-group-edit',
  templateUrl: './edit.component.html',
})
export class SystemBusinessGroupEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      display_name: { type: 'string', title: '名称' },
      dept_business_ids: { type: 'string', title: '事业群' },
    },
    required: ['display_name', 'dept_business_ids',],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $display_name: {
      placeholder: '请输入名称'
    },
    $dept_business_ids: {
      placeholder: '请选择事业群',
      widget: 'select',
      showSearch: true,
      mode: 'multiple',
      asyncData: () => {
        return this._businessGroupService.deptBusinessSelect();
      },
    },
  };

  constructor(
    private _inject: Injector,
    private modal: NzModalRef,
    public _businessGroupService: BusinessGroupService
  ) {
    super(_inject);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._businessGroupService.deptBusinessConfigView(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = {
            id: res.data.id,
            display_name: res.data.display_name,
            dept_business_ids: res.data.dept_businesses.map(m => m.id),
          }
        }
      });
    }
  }

  save(value: deptSettingForm) {
    if (this.record.id > 0) {
      this._businessGroupService.deptBusinessConfigedit(this.record.id, value).subscribe((res) => {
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
