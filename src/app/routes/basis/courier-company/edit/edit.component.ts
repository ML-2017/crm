import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { CourierService } from '../../../../service/courier.service';
import { BaseForm } from '../../../base-form';
import { citysConfig } from '../../../../selects/index.select';
import { tels } from '../../../../utils/form-validator';
import { ExpressCompanyForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-courier-company-edit',
  templateUrl: './edit.component.html',
})
export class BasisCourierCompanyEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['EXPRESS.TYPE'] },
      name: { type: 'string', title: '名称', maxLength: 100 },
      short_name: { type: 'string', title: '简称', maxLength: 2, description: '最大限制2个字符' },
      contact_name: { type: 'string', title: '负责人' },
      contact_phone: { type: 'string', title: '联系电话', description: '多个请用英文逗号（请留意是英文逗号）分割' },
      depts: { type: 'string', title: '适用部门', enum: this.cacheService.getNone('dept') },
      cities: { type: 'string', title: '适用城市' },
      provinces: { type: 'string', title: '适用省份', enum: this.cacheService.getNone('province') },
      default_logistics: {
        type: 'string', title: '默认物流', enum: this.cacheService.getNone('ddl')['SYSTEM.YES_OR_NO'], default: 0
      },
      delivery_min_quantity: { type: 'number', title: '送货上门起发量(件)', default: 9999 },
      status: {
        type: 'string', title: '状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
        default: 1,
      },
    },
    required: [
      'type',
      'name',
      'short_name',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 130,
      grid: { span: 24 },
    },
    $type: {
      placeholder: '请选择类型',
      widget: 'select',
      allowClear: true,
    },
    $name: {
      placeholder: '请填写快递公司名称',
    },
    $short_name: {
      placeholder: '请填写简称',
    },
    $contact_name: {
      placeholder: '请填写负责人',
    },
    $contact_phone: {
      placeholder: '请填写联系电话',
      validator: tels,
    },
    $depts: {
      placeholder: '请选择部门',
      widget: 'fs-tree-select',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
      multiple: true,
      checkable: true,
      allowClear: true,
    },
    $cities: {
      widget: 'select-modal',
      config: citysConfig(
        {
          attr: 'cities',
          searchSchema: <SFSchema>{
            properties: {
              province_id: { type: 'string', width: 200, title: '省份', enum: this.cacheService.getNone('province') },
              name: { type: 'string', title: '城市' },
            }
          },
          searchUi: <SFUISchema>{
            '*': {
              grid: { span: 12 },
            },
            $province_id: {
              width: 200,
              allowClear: true,
              placeholder: '请选择省份'
            },
            $name: {
              placeholder: '请输入城市名'
            },
          },
        },
        'checkbox'
      )
    },
    $provinces: {
      placeholder: '请选择省份',
      widget: 'select',
      showSearch: true,
      mode: 'multiple',

    },
    $default_logistics: {
      placeholder: '请选择默认物流',
      widget: 'radio',
    },
    $delivery_min_quantity: {
      placeholder: '请填写送货上门起发量（件）',
    },
    $status: {
      placeholder: '请选择状态',
      widget: 'radio',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _courierService: CourierService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._courierService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          res.data.depts = res.data.depts.map(m => m.id);
          res.data.provinces = res.data.provinces.map(m => m.id);
          this.i = res.data;
        }
      });
    }
  }

  save(value: ExpressCompanyForm) {
    if (this.record.id > 0) {
      this._courierService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._courierService.add(value).subscribe(res => {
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
