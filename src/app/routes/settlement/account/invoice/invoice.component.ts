import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementAccountCheckFlowComponent } from '../check-flow/check-flow.component';
import { SettlementAccountFlowSelectComponent } from '../flow-select/flow-select.component';
import { SettlementAccountAddStatementComponent } from '../add-statement/add-statement.component';
@Component({
  selector: 'app-settlement-account-invoice-list',
  templateUrl: './invoice.component.html',
})
export class SettlementAccountInvoiceListComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/fhd/list_by_fhd';
  exportUrl: string = '/uf/sync/fhd/export_list_by_fhd';
  /** 流向数据 */
  flowData: any[] = [];
  isVisible: boolean = false;
  @ViewChild('addStatement', { static: true })
  addStatement: SettlementAccountAddStatementComponent;
  record: any;
  searchRecallKey: string = 'settlement_account_search';
  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请输入货品ID' }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' }
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' }
      },
      cbatch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        },
      },
      has_agreement: {
        type: 'string',
        title: '协议',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      hxw: {
        type: 'string',
        title: '核销完',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      jsw_1: {
        type: 'string',
        title: 'JS完',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      can_js: {
        type: 'string',
        title: '可结数量',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          placeholder: '请选择可结数量有无',
          widget: 'select',
          allowClear: true,
        },
      },
      ddate_from: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
      ddate_to: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
    }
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
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '部门', render: 'dept' },
    { title: '销售经理', render: 'manager' },
    { title: '发货日期', index: 'ddate' },
    { title: '发货单号', index: 'cdlcode' },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '配送公司', render: 'company' },
    { title: '业务员', render: 'promoter' },
    { title: '存货名称', render: 'goods' },
    { title: '规格型号', index: 'goods.type' },
    { title: '批号', index: 'cbatch' },
    {
      title: '协议表', render: 'agreement_info',
      filter: {
        key: 'has_agreement',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: '核销完',
      index: 'hxw',
      type: 'yn',
      yn: { truth: 1 },
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: 'JS完',
      index: 'jsw_1',
      type: 'yn',
      yn: { truth: 1 },
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '发货数量', index: 'iquantity', key: 'iquantity', statistical: { type: 'sum', currency: false } },
    { title: '核销数量', index: 'hk_qty', key: 'hk_qty', statistical: { type: 'sum', currency: false } },
    { title: '流向数量', render: 'drug_flow_formal_qty', key: 'drug_flow_formal_qty', statistical: { type: 'sum', currency: false } },
    { title: '已结数量', render: 'settled_qty', key: 'settled_qty', statistical: { type: 'sum', currency: false } },
    { title: '压批数量', render: 'batch_qty', key: 'batch_qty', statistical: { type: 'sum', currency: false } },
    { title: '预占数量', render: 'settling_qty', key: 'settling_qty', statistical: { type: 'sum', currency: false } },
    {
      title: '可结数量', index: 'settlement_qty', key: 'settlement_qty', statistical: { type: 'sum', currency: false },
      filter: {
        key: 'can_js',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.settlement,
          text: '生成结算单',
          click: (record) => {
            this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: record, records: [record], type: 'invoice' }, { size: 800 }).subscribe((res) => {
              if (res) {
                this.flowData = res;
                this.addSettlement(record);
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.searchRecallKeyReset(this.searchRecallKey, this.searchSchema)
  }

  searchCallback(value: any): void {
    this.cacheService.set(this.searchRecallKey, value);
  }

  /**判断是否能生成结算单 */
  get canAddSettlement(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(item =>
      item.sys_company_id === this.selectedRows[0].sys_company_id
      && item._auth.settlement === true);
  }

  /**选择流向 */
  selectFlow(): void {
    this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: this.selectedRows[0], records: this.selectedRows, type: 'invoice' }, { size: 800 }).subscribe((res) => {
      if (res) {
        this.flowData = res;
        this.addSettlement(this.selectedRows[0]);
      }
    });
  }

  /**
   * 生成结算单
   */
  addSettlement(record: any): void {
    this.isVisible = true;
    this.record = record;
  }

  /**查看数据 */
  checkData(item: any, type: string) {
    this.modal.create(SettlementAccountCheckFlowComponent, { record: item, type: type }, { size: 1400 }).subscribe(() => this.reload());
  }
  /**
 * 关闭模态框
 */
  handleCancel(isSave: boolean): void {
    this.isVisible = false;
    if (isSave) {
      this.reload();
    }
  }
}
