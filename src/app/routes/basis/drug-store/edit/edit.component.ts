import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { SFSchema, SFUISchema } from '@delon/form';
import { last } from 'lodash';
import { DrugStoreService } from '../../../../service/drug-store.service';
import { filterAttr, mergeRegionId } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { DrugstoreForm } from '../../../../interface/from.interface';
import { tels } from '../../../../utils/form-validator';

@Component({
  selector: 'app-basis-drug-store-edit',
  templateUrl: './edit.component.html',
})
export class BasisDrugStoreEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '名称', maxLength: 100 },
      district_id: { type: 'number', title: '地区', enum: this._cacheService.getNone('district') },
      type: { type: 'string', title: '药店类型', enum: this.cacheService.getNone('ddl')['DRUGSTORE.TYPE'] },
      assurance: { type: 'string', title: '医保类型', enum: this.cacheService.getNone('ddl')['DRUGSTORE.ASSURANCE'] },
      importance: { type: 'string', title: '重要性', enum: this.cacheService.getNone('ddl')['DRUGSTORE.IMPORTANCE'] },
      phone: { type: 'string', title: '电话', description: '多个请用英文逗号（请留意是英文逗号）分割' },
      address: { type: 'string', title: '详细地址', maxLength: 200 },
      in_channel: { type: 'string', title: '进货渠道', maxLength: 200 },
      level: { type: 'string', title: '药店等级', enum: this.cacheService.getNone('ddl')['DRUGSTORE.LEVEL'] },
      memo: { type: 'string', title: '备注', maxLength: 200 },
      status: { type: 'string', title: '药店状态',
        enum: [
          { label: '启用', value: 1},
          { label: '禁用', value: 0 },
        ],
        default: 1,
      },
    },
    required: ['name', 'district_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请输入药店名称',
    },
    $phone: {
      placeholder: '请输入手机号码',
      validator: tels,
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择药店类型',
    },
    $assurance: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医保类型',
    },
    $importance: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择重要性',
    },
    $district_id: {
      widget: 'cascader',
      placeholder: '请选择省/市/(县、区)',
      showSearch: true,
      allowClear: true,
    },
    $address: {
      placeholder: '请输入药店详细地址',
    },
    $in_channel: {
      placeholder: '请输入进货渠道',
    },
    $level: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择药店等级',
    },
    $memo: {
      placeholder: '请输入备注',
    },
    $status: {
      widget: 'radio',
    },
  };

  constructor(
    private modal: NzModalRef,
    public msgSrv: NzMessageService,
    private _injector: Injector,
    private _cacheService: CacheService,
    private _drugStoreService: DrugStoreService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._drugStoreService.view(this.record.id).subscribe(res => {
      this.i = mergeRegionId(res.data, ['province_id', 'city_id', 'district_id'], 'district_id');
    });
  }

  /**
   * 提交
   * @param {DrugstoreForm} value
   */
  save(value: DrugstoreForm) {
    const param = filterAttr([
      'name',
      'type',
      'assurance',
      'importance',
      'district_id',
      'address',
      'phone',
      'in_channel',
      'level',
      'memo',
      'status'
    ], value);
    param.district_id = last(param.district_id);
    if (this.record.id > 0) {
      this._drugStoreService.edit(this.record.id, param).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._drugStoreService.add(param).subscribe((res) => {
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
