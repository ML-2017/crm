import { Component, OnInit, Injector } from '@angular/core';
import { DiscountService } from '../../../../service/discount.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { DiscountSumEditComponent } from '../edit/edit.component';
import { DiscountSumDtlListComponent } from '../dtl-list/dtl-list.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-discount-sum-list',
  templateUrl: './list.component.html',
})
export class DiscountSumListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/list';

  exportUrl: string = '/ticket_discount/export';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
        },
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
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      data_id: {
        type: 'string',
        title: '单号',
        ui: {
          placeholder: '请输入结算单号',
        },
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: {
          placeholder: '请输入推广人名称',
        },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        },
      },
      cbatch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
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
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '部门名称',
      index: 'dept.name',
      renderTitle: 'dept',
      render: 'dept',
    },
    {
      title: '客户',
      index: 'customer.name',
      render: 'customer',
      filter: {
        type: 'keyword',
        key: 'customer_name',
      },
    },
    {
      title: '推广人',
      index: 'promoter.name',
      render: 'promoter',
      filter: {
        type: 'keyword',
        key: 'promoter_name',
      },
    },
    {
      title: '配送公司',
      index: 'company.name',
      render: 'company',
      filter: {
        type: 'keyword',
        key: 'company_name',
      },
    },
    {
      title: '发货单号',
      index: 'fhd.cdlcode',
      type: 'link',
      click: item => {
        this.router.navigateByUrl(
          `/marketing/invoice?autoid=${item.fhd_auto_id}`,
        );
      },
    },
    {
      title: '销售申请单号',
      index: 'fhd.sale_request_id',
      type: 'link',
      click: item => {
        this.router.navigate([
          '/marketing/salereq',
          this.deepGet(item, 'fhd.sale_request_id'),
        ]);
      },
    },
    {
      title: '批号',
      index: 'fhd.cbatch',
      filter: { type: 'keyword', key: 'cbatch' },
    },
    {
      title: '货品',
      index: 'goods.name',
      render: 'goods',
      filter: {
        type: 'keyword',
        key: 'goods_name',
      },
    },
    { title: '货品规格', index: 'goods.type' },
    {
      title: '终端',
      index: 'terminal.name',
      render: 'terminal',
      filter: {
        type: 'keyword',
        key: 'terminal_name',
      },
    },
    { title: '销售数量', index: 'flow_num' },
    {
      title: '扣率',
      index: 'js_rate',
      key: 'js_rate',
      statistical: { type: 'sum', currency: false },
    },
    { title: '票折类型', index: 'type_name' },
    {
      title: '余额',
      index: 'balance',
      key: 'balance',
      statistical: { type: 'sum', currency: false },
    },
    { title: '是否计业绩', index: 'is_performance', render: 'is_performance' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '最后更新', type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      acl: {
        ability: ['ticket_discount.edit', 'ticket_discount.dtl.show'],
      },
      buttons: [
        {
          acl: {
            ability: ['ticket_discount.edit'],
          },
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(DiscountSumEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['ticket_discount.dtl.show'],
          },
          text: '明细',
          click: record => {
            this.modal
              .create(
                DiscountSumDtlListComponent,
                { record, parentSt: this.st },
                { size: 900 },
              )
              .subscribe();
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService,
    private route: ActivatedRoute,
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

  ngOnInit(): void {
    this.STConfig.scroll = { x: 'max-content' };
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, this.listQueryParams, params);
      });
    }
    this.route.queryParams.subscribe(params => {
      if (params.creatorId) {
        this.modal
          .createStatic(
            DiscountSumEditComponent,
            { mainRecord: params },
            { size: 'md' },
          )
          .subscribe(() => this.st.reload());
      }
    });
  }
  _onReuseInit() {
    this.route.queryParams.subscribe(params => {
      if (params.creatorId) {
        this.modal
          .createStatic(
            DiscountSumEditComponent,
            { mainRecord: params },
            { size: 'md' },
          )
          .subscribe(() => this.st.reload());
      }
    });
  }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(DiscountSumEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._discountService.remove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
