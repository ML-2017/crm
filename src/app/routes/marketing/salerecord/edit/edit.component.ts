import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { Salerecord } from '../../../../interface/from.interface';
import { map } from 'rxjs/operators';
import { first, merge } from 'lodash';
import { filterSysCompany } from '../../../../utils/utils';
import {
  customerConfig,
  promoterConfig,
} from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-salerecord-edit',
  templateUrl: './edit.component.html',
})
export class MarketingSalerecordEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
      },
      record_date: { type: 'string', title: '备案日期', default: new Date() },
      specific_customer: {
        type: 'string',
        title: '明确开户人',
        enum: this.cacheService.getNone('ddl')['SALERECORD.SPECIFIC_CUSTOMER'],
      },
      customer_name: { type: 'string', title: '开户人名' },
      customer_id: { type: 'string', title: '业务员' },
      promoter_id: { type: 'string', title: '推广人' },
      is_old: {
        type: 'string',
        title: '老客户',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 1,
      },
      need_flow: {
        type: 'string',
        title: '是否需流向',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 1,
      },
      customer_type: {
        type: 'string',
        title: '客户类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_TYPE'],
        default: 3,
      },
      customer_pattern: {
        type: 'string',
        title: '客户模式',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_PATTERN'],
        default: 1,
      },
      sale_level: {
        type: 'string',
        title: '销售级别',
        enum: this.cacheService.getNone('ddl')['SALERECORD.SALE_LEVEL'],
        default: 1,
      },
      cascader: {
        type: 'string',
        title: '省/市',
        enum: this.cacheService.getNone('city'),
      },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      'record_date',
      'specific_customer',
      'customer_id',
      'promoter_id',
      'is_old',
      'need_flow',
      'customer_type',
      'customer_pattern',
      'sale_level',
    ],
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
    },
    $record_date: {
      widget: 'date',
      placeholder: '请选择备案日期',
    },
    $customer_name: {
      placeholder: '请填写开户人名',
      visibleIf: {
        specific_customer: (value: any) => {
          return value == 2;
        },
      },
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      visibleIf: {
        specific_customer: (value: any) => {
          return value == 1;
        },
      },
      config: customerConfig({
        filterId: 'id',
        filterName: 'name',
        attr: 'customer',
      }),
      change: item => {
        if (this.i.id == 0) {
          this.i['customer'] = first(item);
          this.sf.setValue('/cascader', [
            first(item).province_id,
            first(item).city_id,
          ]);
        }
        let params = this.ui.$promoter_id.config.params;
        params = merge(params, { customer_id: first(item).id });
      },
    },
    $specific_customer: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择明确开户人',
      change: value => {
        let params = this.ui.$promoter_id.config.params;
        if (value == 1) {
          params = merge(params, {
            customer_id: this.i.customer ? this.i.customer.id : null,
          });
        } else {
          if (this.sf.getValue('/promoter_id')) {
            this.sf.setValue('/promoter_id', null);
          }
          delete params['customer_id'];
        }
      },
    },
    $promoter_id: {
      widget: 'select-modal',
      placeholder: '请选择推广人',
      config: promoterConfig({ params: { favor: 1 }, attr: 'promoter' }),
    },
    $is_old: {
      widget: 'radio',
    },
    $need_flow: {
      widget: 'radio',
    },
    $customer_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择客户类型',
      change: value => {
        this.sf.setValue('/customer_type', value);
        this.querySetNeedFlow() ? this.sf.setValue('/need_flow', 1) : '';
      },
    },
    $customer_pattern: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择客户模式',
      change: value => {
        this.sf.setValue('/customer_pattern', value);
        this.querySetNeedFlow() ? this.sf.setValue('/need_flow', 1) : '';
      },
    },
    $sale_level: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择销售级别',
    },
    $cascader: {
      widget: 'cascader',
      allowClear: true,
      showSearch: true,
      placeholder: '请选择省/市区',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写申请说明',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.ui.$promoter_id.config.params = {
        disabled: 0,
        user_id: this.deepGet(this.record, 'creator.id'),
      };
      this.ui.$customer_id.config.params = {
        user_id: this.deepGet(this.record, 'creator.id'),
      };

      this._saleRecordService
        .view(this.record.id)
        .pipe(
          map(m => {
            m.data['customer'] = {
              id: m.data.customer_id,
              name: m.data.customer_name,
              province_name: m.data.city.province_name,
              city_name: m.data.city.name,//增加城市与地区PX
            };
            return m;
          }),
        )
        .subscribe(res => {
          if (res.code === 0) {
            this.i = res.data;
            // 设置表单只读项
            this.readOnlys = ['customer_id', 'sys_company_id'];
            res.dtl_count > 0 ? this.setFromReadOnlys(this.schema) : null;
          }
        });
    } else {
      this.ui.$promoter_id.config.params = { disabled: 0, favor: 1 };
      this.ui.$customer_id.config.params = { favor: 1 };
    }
  }

  /**
   * 查询客户类型值是否为其他&&客户模式是否为两票制, 如果条件成立将[是否需要流向]字段设为是并禁止修改
   * @returns {boolean}
   */
  querySetNeedFlow(): boolean {
    const bool =
      this.sf.value.customer_pattern == 1 && this.sf.value.customer_type == 3
        ? true
        : false;
    if (bool) {
      this.sf._schema.properties.need_flow.readOnly = bool;
    } else {
      this.sf._schema.properties.need_flow.readOnly = bool;
    }
    return bool;
  }

  /**
   * 数据变更时回调
   * @param {any} value 表单数据
   * @param {SFComponentsf} sf
   */
  formChange(value: any, sf: SFComponent): void {
    this.querySetNeedFlow();
  }

  /**
   * 保存
   * @param {Salerecord} value
   */
  save(value: Salerecord) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._saleRecordService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._saleRecordService.add(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(res.data && res.data.id);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
