import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { OrganizationService } from '../../../../service/organization.service';
import { RegionService } from '../../../../service/region.service';
import { NccService } from '../../../../service/ncc.service';
import { nccConfig } from '../../../../selects/dept.select';
import { BusinessGroupService } from '../../../../service/business-group.service';
@Component({
  selector: 'app-auths-organization-edit',
  templateUrl: './edit.component.html',
})
export class AuthsOrganizationEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      parent_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      name: { type: 'string', title: '名称' },
      province_id: { type: 'string', title: '负责区域', enum: this.cacheService.getNone('province') },
      ncc_dept_ids: { type: 'string', title: '绑定ERP部门' },
      dept_business_id: { type: 'string', title: '所属事业群' },
      is_independent: { type: 'string', title: '是否独立', enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }] },
    },
    required: ['name'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $parent_id: {
      widget: 'tree-select',
      showSearch: true,
      placeholder: '请选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
    },
    $name: {
      placeholder: '请填写名称',
    },
    $province_id: {
      widget: 'select',
      allowClear: true,
      showSearch: true,
      mode: 'multiple',
      placeholder: '请选择负责区域',
      asyncData: () => {
        return this.regionService.getProvinceList({ ps: 100 }).pipe(
          map((m) => {
            return m.data.map(m => ({ label: m.name, value: m.id }));
          })
        );
      },
    },
    $ncc_dept_ids: {
      widget: 'select-modal',
      config: nccConfig({
        attr: 'ncc_depts',
      }, 'checkbox'),
    },
    $dept_business_id: {
      placeholder: '请选择事业群',
      widget: 'tree-select',
      defaultExpandAll: true,
      allowClear: true,
      dropdownStyle: { height: '60vh', 'overflow-y': 'auto' },
      asyncData: () => {
        return this._businessGroup.getTreeOptions();
      },
    },
    $is_independent: {
      placeholder: '请选择是否独立',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public regionService: RegionService,
    public nccService: NccService,
    public organizationService: OrganizationService,
    public _businessGroup: BusinessGroupService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.key > 0) {
      this.organizationService.deptView(this.record.key).subscribe((res) => {
        const { data } = res;
        if (res.code === 0) {
          this.i = {
            ncc_depts: data.ncc_depts,
            parent_id: data.parent_id,
            name: data.name,
            province_id: data.provinces.map(m => m.id),
            ncc_dept_ids: data.ncc_depts.map((m) => m.id),
            dept_business_id: data.dept_business_id,
            is_independent: data.is_independent
          }
        }
      });
    }
  }

  save(value: any) {
    if (this.record.key) {
      this.organizationService.edit(this.record.key, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.organizationService.add(value).subscribe((res) => {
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
