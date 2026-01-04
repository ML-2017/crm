import { Component, OnInit, Injector } from '@angular/core';
import { DiscountService } from '../../../../service/discount.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { filterSysCompany } from '../../../../utils/utils';
import { DiscountTicketDiscountLedgerEditComponent } from '../edit/edit.component';
import { DiscountTicketDiscountLedgerDtlListComponent } from '../dtl-list/dtl-list.component';
import { DiscountTicketDiscountLedgerRechargeComponent } from '../recharge/recharge.component';

@Component({
  selector: 'app-discount-ticket-discount-ledger-list',
  templateUrl: './list.component.html',
})
export class DiscountTicketDiscountLedgerListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/ledger/list';

  exportUrl: string = '/ticket_discount/ledger/export';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: { widget: 'select', allowClear: true, placeholder: '请选择所属公司' },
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
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      company_name: {
        type: 'string',
        title: '商业公司',
        ui: {
          placeholder: '请输入商业公司',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: { placeholder: '请输入货品' },
      },
      goods_type: {
        type: 'string',
        title: '规格',
        ui: { placeholder: '请输入规格' },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择状态',
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
    },
    {
      title: '部门名称',
      index: 'dept.name',
      render: 'dept',
    },
    {
      title: '商业公司',
      index: 'company.name',
      render: 'company',
    },
    {
      title: '货品',
      index: 'goods.name',
      render: 'goods',
    },
    { title: '规格', index: 'goods.type' },
    {
      title: '票折余额',
      index: 'balance',
      key: 'balance',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '状态', render: 'status', filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '正常', value: '1' },
          { text: '禁用', value: '0' },
        ]
      }
    },
    { title: '更新人', index: 'updater.name', render: 'updater' },
    { title: '更新时间', type: 'date', index: 'updated_at' },
    {
      title: '操作',
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          acl: {
            ability: ['ticket_discount_ledger.edit'],
          },
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(DiscountTicketDiscountLedgerEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['ticket_discount_ledger.dtl.show'],
          },
          text: '查看明细',
          click: record => {
            this.modal
              .create(
                DiscountTicketDiscountLedgerDtlListComponent,
                { record, parentSt: this.st },
                { size: 1200 },
              )
              .subscribe();
          },
        },
        {
          acl: {
            ability: ['ticket_discount_ledger.recharge'],
          },
          text: '充值',
          iif: item => item._auth.recharge,
          click: record => {
            this.modal
              .create(DiscountTicketDiscountLedgerRechargeComponent, { i: { id: 0, amount: null, memo: '' }, record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.keyword) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void { }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(DiscountTicketDiscountLedgerEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 正常/禁用 */
  active(row): void {
    row.loading = true;
    this._discountService.activeTicketDiscountLedger(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
}
