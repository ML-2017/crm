import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { DiscountService } from '../../../../service/discount.service';
import { filterSysCompany } from '../../../../utils/utils';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { DiscountSaleBookRechargeComponent } from '../recharge/recharge.component';
import { DiscountSaleBookEditComponent } from '../edit/edit.component';
import { DiscountSaleBookBatchAuditComponent } from '../batch-audit/batch-audit.component';
import { DiscountSaleBookDetailListComponent } from '../detail-list/detail-list.component';
@Component({
  selector: 'app-discount-sale-book-list',
  templateUrl: './list.component.html',
})
export class DiscountSaleBookListComponent extends TableBasis implements OnInit {
  url: string = '/discount/sale/list';
  exportUrl: string = '/discount/sale/export';
  saleDiscountCount: number = 0;
  @ViewChild('asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID'
        }
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: { widget: 'select', placeholder: '请选择所属公司', allowClear: true }
      },
      type: {
        type: 'string',
        title: '折扣类型',
        enum: this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择折扣类型' }
      },
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员名称'
        }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      is_performance: {
        type: 'string',
        title: '是否计入业绩',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否计入业绩'
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [{ label: '正常', value: 1 }, { label: '禁用', value: 0 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择状态' }
      },
      have_balance: {
        type: 'string',
        title: '余额',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择余额有无'
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司', index: 'sys_company.name', filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '折扣类型', index: 'type_name',
      filter: {
        key: 'types',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE'], 'label', 'value'),
        multiple: true,
      }
    },
    { title: '业务员', index: 'operator.name', render: 'operator', filter: { type: 'keyword', key: 'operator_name' } },
    { title: '部门名称', index: 'dept.name', render: 'dept', filter: { type: 'keyword', key: 'dept_name' } },
    {
      title: '余额', index: 'balance', render: 'balance', filter: {
        key: 'have_balance',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      },
      key: 'balance', statistical: { type: 'sum', currency: false }
    },
    {
      title: '是否计入业绩', index: 'is_performance',
      render: 'is_performance',
      filter: {
        key: 'is_performance',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: '状态', index: 'status', render: 'status', filter: {
        key: 'status',
        menus: [
          { text: '正常', value: 1 },
          { text: '禁用', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '更新人', index: 'update.name', render: 'updater' },
    { title: '更新时间', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(DiscountSaleBookEditComponent, { i: { id: 0 }, record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '充值',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(DiscountSaleBookRechargeComponent, { i: { id: 0 }, record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '明细',
          click: (record) => {
            this.modal.create(DiscountSaleBookDetailListComponent, { i: { id: 0 }, record }, { size: 1300 }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public _discountService: DiscountService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  resprocessCallback(data: STData[]): STData[] {
    this.getSaleDiscountCount();
    return data;
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params);
      });
    }
  }

  add(): void {
    this.modal.create(DiscountSaleBookEditComponent, { i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 批量审核 */
  batchAudit(): void {
    this.modal.create(DiscountSaleBookBatchAuditComponent, { i: { id: 0 } }, { size: 1200 }).subscribe(() => this.reload());
  }

  /** 获取销售折扣台账待审批数量 */
  getSaleDiscountCount(): void {
    this._discountService.getSaleDiscountCount().subscribe((res) => {
      if (res.code === 0) {
        this.saleDiscountCount = res.data.count;
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._discountService.removeSaleDiscount(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
