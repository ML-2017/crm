import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { BondService } from '../../../../service/bond.service';
import { BondForm } from '../../../../interface/from.interface';
import { ufCustomerConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-bond-list-edit',
  templateUrl: './edit.component.html',
})
export class BondListEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      operator_id: { type: 'string', title: '业务员' },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['BOND.TYPE'] },
      status: { type: 'string', title: '状态', enum: [{ label: '可使用', value: 1 }, { label: '不可使用', value: 0 }], default: 1 },
    },
    required: ['sys_company_id', 'operator_id', 'dept_id', 'type', 'status'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        if (this.sf.getValue('/operator_id')) {
          this.sf.setValue('/operator_id', null);
        }
        if (value) {
          this.ui.$operator_id.config.params.sys_company_id = value;
        }
      },
    },
    $operator_id: {
      widget: 'select-modal',
      config: ufCustomerConfig({
        attr: 'operator',
        modalSize: 'lg',
        params: {},
        searchParam: 'keyword',
      }),
    },
    $dept_id: {
      widget: 'tree-select',
      placeholder: '请选择部门',
      defaultExpandAll: true,
      allowClear: true,
      showSearch: true,
      dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择类型',
    },
    $status: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择状态',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _bondService: BondService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._bondService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          res.data.operator = {
            id: res.data.operator_id,
            name: res.data.operator_name,
          }
          this.ui.$operator_id.config.params.sys_company_id = this.deepGet(res.data, 'sys_company.id');
          if (res.data.operator) {
            this.i = res.data;
          }
        }
      });
    }
  }

  save(value: BondForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._bondService.edit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._bondService.add(value).subscribe((res) => {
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
