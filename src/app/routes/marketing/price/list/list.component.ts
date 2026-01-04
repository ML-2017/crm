import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { PriceService } from '../../../../service/price.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { MarketingPricePriceAdjustmentComponent } from '../price-adjustment/price-adjustment.component';
import { MarketingPriceAdjustmentLogComponent } from '../price-adjustment-log/price-adjustment-log.component';

@Component({
  selector: 'app-marketing-price-list',
  templateUrl: './list.component.html',
})
export class MarketingPriceListComponent extends TableBasis implements OnInit {
  url: string = '/price/list';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID号',
        }
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: {
          placeholder: '请输入客户ID',
        }
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门信息',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门信息',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: {
          placeholder: '请输入货品ID',
        }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        }
      },
      price_type: {
        type: 'string',
        title: '价格类型',
        enum: this.cacheService.getNone('ddl')['PRICE.PRICE_TYPE'],
        ui: {
          placeholder: '请选择价格类型',
          widget: 'select',
          allowClear: true,
        }
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '启用', value: 1 },
          { label: '停用', value: 0 },
        ],
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        }
      },
      valid_date_from: {
        type: 'string',
        title: '生效日期',
        ui: {
          widget: 'date',
          end: 'valid_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      valid_date_to: {
        type: 'string',
        title: '生效日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: '全选', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
      click: (record) => {
        this.router.navigate(['/marketing/price', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司', index: 'goods.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      },
    },
    { title: '客户', render: 'customer', filter: { type: 'keyword', key: 'customer_name' } },
    { title: '部门信息', index: 'dept_goods.goods_dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '货品名称', index: 'goods.name', render: 'goods', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '货品规格', index: 'goods.type' },
    { title: '申请价', sort: true, index: 'price' },
    { title: 'JS价', sort: true, index: 'deal_price' },
    { title: '基础价', sort: true, index: 'dept_goods.base_price', acl: { ability: ['goods.show_base_price'] } },
    {
      title: '价格类型', index: 'price_type_name', render: 'price_type',
      filter: {
        key: 'price_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['PRICE.PRICE_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '创建人', render: 'creator' },
    { title: '最后修改人', render: 'updater' },
    { title: '生效时间', sort: true, type: 'date', index: 'valid_at' },
    {
      title: '状态', index: 'status', type: 'tag',
      tag: {
        0: { text: '停用', color: 'red' },
        1: { text: '启用', color: 'green' },
      },
      filter: {
        menus: [
          { text: '启用', value: 1, checked: true },
          { text: '停用', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['price.edit', 'price.activate']
      },
      buttons: [
        {
          text: '启用',
          iif: item => item._auth.activate && !item.status,
          click: (record) => {
            this._priceService.start([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          }
        },
        {
          text: '停用',
          iif: item => item._auth.activate && !!item.status,
          click: (record) => {
            this._priceService.stop([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _priceService: PriceService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._priceService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**调价 */
  priceAdjustment() {
    this.modal
      .createStatic(MarketingPricePriceAdjustmentComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }
  /**调价日志 */
  priceAdjustmentLog() {
    this.modal
      .createStatic(MarketingPriceAdjustmentLogComponent, { i: { id: 0 } }, { size: 1200 })
      .subscribe(() => this.st.reload());
  }
}
