import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FlowDrugflowformalEditComponent } from '../edit/edit.component';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-flow-drugflowformal-list',
  templateUrl: './list.component.html',
})
export class FlowDrugflowformalListComponent extends TableBasis
  implements OnInit {
  url: string = '/drug_flow/formal/list';
  exportUrl: string = '/drug_flow/formal/export';
  searchSchema: SFSchema = {
    properties: {
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请填写区域经理' },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请填写业务员' },
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请填写配送公司' },
      },
      terminal_name: {
        type: 'string',
        title: '终端',
        ui: { placeholder: '请填写终端' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请填写货品名称' },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请填写货品规格' },
      },
      flow_type: {
        type: 'string',
        title: '流向类型',
        enum: this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择流向类型',
          allowClear: true,
        },
      },
      uf_dl_code: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请填写发货单号' },
      },
      sale_request_id: {
        type: 'string',
        title: '销售单号',
        ui: { placeholder: '请填写销售单号' },
      },
      has_ticket_discount: {
        type: 'string',
        title: '是否有票折',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否有票折'
        },
      },
      goods_package: {
        type: 'string',
        title: '货品批号',
        ui: { placeholder: '请填写货品批号' },
      },
      create_date_from: {
        type: 'string',
        title: '创建日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' },
      },
      create_date_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      'creator_dept_ids[]': {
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
      is_direct_connect: {
        type: 'string',
        title: '是否直连',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否直连'
        },
      },
      delivery_date_from: {
        type: 'string',
        title: '配送日期起',
        ui: { widget: 'date', end: 'delivery_date_to', format: 'YYYY-MM-DD' },
      },
      delivery_date_to: {
        type: 'string',
        title: '配送日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      width: '80px',
      fixed: 'left',
    },
    {
      title: '所属公司',
      index: 'goods.sys_company.name',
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
      title: '应用JS',
      index: 'settlement_ids',
      type: 'link',
      render: 'settlement',
      filter: {
        key: 'has_js',
        menus: [
          { text: '全部', value: null },
          { text: '已应用', value: 1 },
          { text: '未应用', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '部门名称', index: 'creator.dept_name' },
    { title: '业务员', index: 'salesman.uf.name', render: 'customer' },
    {
      title: '流向',
      index: 'flow_type_name',
      filter: {
        key: 'flow_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '直连',
      index: 'is_direct_connect',
    },
    {
      title: '配送公司',
      index: 'delivery_company',
      render: 'delivery_company',
    },
    { title: '配送日期', sort: true, index: 'delivery_date' },
    { title: '终端名称', index: 'terminal_name', render: 'terminal_name' },
    // {
    //   title: '跨范围配送',
    //   index: 'is_over_scope',
    //   filter: {
    //     menus: [
    //       { text: '是', value: 1 },
    //       { text: '否', value: 0 },
    //     ],
    //     multiple: false,
    //   },
    //   render: 'is_over_scope',
    // },
    { title: '省市区', render: 'region' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    { title: '货品批号', index: 'goods_package', filter: { type: 'keyword' } },
    {
      title: '原始流向数量',
      index: 'source_quantity',
      key: 'source_quantity',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '流向数量',
      index: 'quantity',
      key: 'quantity',
      statistical: { type: 'sum', currency: false },
    },
    { title: '货品销售单价', index: 'goods_sale_price' },
    { title: '销售申请单号', index: 'sale_request_id' },
    {
      title: '票折ID',
      index: 'ticket_discount_ledger_dtl_id',
      filter: {
        key: 'has_ticket_discount',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '票折金额',
      index: 'ticket_discount_ledger_amount',
      key: 'ticket_discount_ledger_amount',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '已归还数量',
      index: 'calc_ygh_qty',
      key: 'calc_ygh_qty',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '未归还数量',
      index: 'calc_wgh_qty',
      key: 'calc_wgh_qty',
      statistical: { type: 'sum', currency: false },
      filter: {
        key: 'calc_wgh_qty_filter',
        menus: [
          { text: '不为0', value: 1 },
          { text: '为0', value: 2 },
        ],
        multiple: false,
      },
    },
    { title: '借支原因', index: 'borrow_reason' },
    { title: '归还日期', index: 'return_date' },
    { title: '发货单号', index: 'uf_dl_code' },
    { title: '备注', index: 'memo' },
    { title: '创建日期', sort: true, type: 'date', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'text-center text-nowrap',
      acl: {
        ability: ['drugflowformal.edit'],
      },
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                FlowDrugflowformalEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _drugFlowService: DrugFlowService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
  }

  /** 结算查看 */
  settlementView(id: number, type: number): void {
    if (type == 3) {
      this.router.navigate(['/settlement-jc/apply', id]);
    } else {
      this.router.navigate(['/settlement/apply', id]);
    }

  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._drugFlowService.formalRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
