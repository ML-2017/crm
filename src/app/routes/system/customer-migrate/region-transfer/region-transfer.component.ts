import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { first } from 'lodash';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { RegionService } from '../../../../service/region.service';
import { CustomerMigrateMoveArea } from '../../../../interface/from.interface';

@Component({
  selector: 'app-customer-migrate-region-transfer',
  templateUrl: './region-transfer.component.html',
})
export class CustomerMigrateRegionTransferComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 当前选择省份 */
  provinceId: number;
  /** 原用户 */
  fromUser: any;
  /** 目标用户 */
  toUser: any;

  schema: SFSchema = {
    properties: {
      from_user_id: { type: 'string', title: '原始用户' },
      province_ids: { type: 'string', title: '转移省份', enum: this.cacheService.getNone('province') },
      city_ids: { type: 'string', title: '转移城市' },
      to_user_id: { type: 'string', title: '目标用户' },
    },
    required: ['province_ids', 'from_user_id', 'to_user_id'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $from_user_id: {
      widget: 'select-modal',
      placeholder: '请选择原用户',
      config: <selectModal>{
        url: '/user/list',
        searchParam: 'keyword',
        attr: 'from_user',
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
      },
      change: (item) => {
        if (first(item)) {
          this.i.from_user = this.fromUser = first(item);
        }
      }
    },
    $province_ids: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择省份',
      change: (value) => {
        this.provinceId = value;
        this.sf.refreshSchema()
        .setValue('/province_ids', value)
        .setValue('/from_user_id', this.deepGet(this.fromUser, 'id'))
        .setValue('/to_user_id', this.deepGet(this.toUser, 'id'));
      },
    },
    $city_ids: {
      widget: 'select',
      placeholder: '请选择城市',
      mode: 'multiple',
      allowClear: true,
      showSearch: true,
      dropdownStyle: {height: '80vh', 'overflow': 'auto'},
      asyncData: () => {
        return this._region.getCityList({province_id: this.provinceId, ps: 10000}).pipe(map(v => {
          return v.data.map((m) => {
            return {label: m.name, value: m.id};
          });
        }));
      }
    },
    $to_user_id: {
      widget: 'select-modal',
      placeholder: '请选择目标用户',
      config: <selectModal>{
        url: '/user/list',
        searchParam: 'keyword',
        attr: 'to_user',
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
      },
      change: (item) => {
        if (first(item)) {
          this.i.to_user = this.toUser = first(item);
        }
      }
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _region: RegionService,
    private _customerMangement: CustomerManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._customerMangement.migrateView(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: CustomerMigrateMoveArea) {
    // 省份转换数组
    value['province_ids'] = [value['province_ids']];
    if (this.record.id > 0) {

    } else {
      this._customerMangement.migrateMoveArea(value).subscribe((res) => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close() {
    this.nzmodal.destroy();
  }
}
