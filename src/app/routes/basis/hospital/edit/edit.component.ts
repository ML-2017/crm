import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { HospitalService } from '../../../../service/hospital.service';
import { filterAttr, mergeRegionId } from '../../../../utils/utils';
import { last } from 'lodash';
import { BaseForm } from '../../../base-form';
import { tels } from '../../../../utils/form-validator';

@Component({
  selector: 'app-basis-hospital-edit',
  templateUrl: './edit.component.html',
})
export class BasisHospitalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '医院名称', maxLength: 100 },
      district_id: { type: 'string', title: '县区', enum: this.cacheService.getNone('district') },
      level: { type: 'string', title: '医院等级', enum: this.cacheService.getNone('ddl')['HOSPITAL.LEVEL'] },
      property: { type: 'string', title: '医院性质', enum: this.cacheService.getNone('ddl')['HOSPITAL.PROPERTY'] },
      type: { type: 'string', title: '医院级别', enum: this.cacheService.getNone('ddl')['HOSPITAL.TYPE'] },
      category: { type: 'string', title: '医院地位', enum: this.cacheService.getNone('ddl')['HOSPITAL.CATEGORY'] },
      phone: { type: 'string', title: '电话', description: '多个请用英文逗号（请留意是英文逗号）分割' },
      address: { type: 'string', title: '地址', maxLength: 150 },
      status: { type: 'string', title: '状态', default: 1, enum: [{label: '启用', value: 1}, {label: '禁用', value: 0}] },
      old_name: { type: 'string', title: '历史名称', maxLength: 100 },
      short_name: { type: 'string', title: '简称', maxLength: 100 },
      second_name: { type: 'string', title: '三方数据医院名称', maxLength: 100 },
      code: { type: 'string', title: '医院编码' },
      special: { type: 'string', title: '专科', maxLength: 1000 },
      count_of_bed: { type: 'integer', title: '床位数', minimum: 0 },
      count_of_day: { type: 'integer', title: '日门诊量', minimum: 0 },
    },
    required: ['name', 'district_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写医院名称',
    },
    $level: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医院等级',
    },
    $property: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医院性质',
    },
    $status: {
      widget: 'radio',
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医院级别',
    },
    $category: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医院地位',
    },
    $district_id: {
      widget: 'cascader',
      placeholder: '请选择地区',
      showSearch: true,
      allowClear: true,
    },
    $phone: {
      placeholder: '请填写电话',
      validator: tels,
    },
    $address: {
      placeholder: '请填写地址',
    },
    $old_name: {
      placeholder: '请填写历史名称',
    },
    $short_name: {
      placeholder: '请填写简称',
    },
    $second_name: {
      placeholder: '请填写三方数据医院名称',
    },
    $code: {
      placeholder: '请填写医院编码',
    },
    $special: {
      placeholder: '专科',
    },
    $count_of_bed: {
      placeholder: '请填写床位数',
    },
    $count_of_day: {
      placeholder: '请填写日门诊量',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _hospitalService: HospitalService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._hospitalService.view(this.record.id).subscribe(res => (this.i = mergeRegionId(res.data, ['province_id', 'city_id', 'district_id'], 'district_id')));
  }

  save(value: any) {
    let param = filterAttr(['name','level','property','status','type','category','district_id','phone','address','old_name','short_name','second_name','code','special','count_of_bed','count_of_day'], value);
    param.district_id = last(param.district_id);
    if (this.record.id > 0) {
      this._hospitalService.edit(this.record.id, param).subscribe(res => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._hospitalService.add(param).subscribe(res => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
