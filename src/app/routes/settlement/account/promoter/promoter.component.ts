import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementAccountPromoterTerminalDetailComponent } from '../promoter-terminal-detail/promoter-terminal-detail.component';
import { SettlementAccountBatchingDetailComponent } from '../batching-detail/batching-detail.component';
import { SettlementAccountAddStatementComponent } from '../add-statement/add-statement.component';
import { SettlementAccountFlowSelectComponent } from '../flow-select/flow-select.component';
@Component({
  selector: 'app-settlement-account-promoter-list',
  templateUrl: './promoter.component.html',
})
export class SettlementAccountPromoterListComponent extends TableBasis implements OnInit {
  url: string = '/sale_record/dtl/list_by_promoter';
  exportUrl: string = '/sale_record/dtl/export_list_by_promoter';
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
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' }
      },
      province_id: {
        type: 'string',
        title: '省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择省份',
          allowClear: true,
        },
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
      status: {
        type: 'string',
        title: '备案状态',
        enum: [
          { label: '激活', value: 1 },
          { label: '审批中', value: 2 },
          { label: '废除', value: 0 },
        ],
        ui: {
          placeholder: '请选择备案状态',
          widget: 'select',
          allowClear: true,
        },
      },
      can_js: {
        type: 'string',
        title: '可结数量',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          placeholder: '请选择可结数量',
          widget: 'select',
          allowClear: true,
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '部门', render: 'dept' },
    { title: '区域经理', render: 'creator' },
    { title: '推广人', render: 'promoter' },
    { title: '省份', index: 'sale_record.promoter.province.name' },
    { title: '货品', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '一级推广供价', index: 'price_1' },
    {
      title: '备案状态', render: 'status',
      filter: {
        key: 'status',
        menus: [
          { text: '激活', value: 1 },
          { text: '审批中', value: 2 },
          { text: '废除', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '历史已结(盒)', render: 'historySettled' },
    { title: '流程中数量(盒)', render: 'inProcessQuantity' },
    { title: '未结数量(盒)', render: 'unsettledQuantity' },
    { title: '压批数量(盒)', render: 'batchQuantity' },
    {
      title: '可结数量(盒)', index: 'settlement_qty',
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
          text: '生成结算单',
          iif: (item) => item._auth.settlement,
          click: (record) => {
            this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: record, type: 'promoter' }, { size: 800 }).subscribe((res) => {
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
      item.sale_record.promoter_id === this.selectedRows[0].sale_record.promoter_id
      && item.sale_record.creator_id === this.selectedRows[0].sale_record.creator_id
      && item.sale_record.sys_company_id === this.selectedRows[0].sale_record.sys_company_id
      && item._auth.settlement === true);
  }

  /**选择流向 */
  selectFlow(): void {
    this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: this.selectedRows[0], type: 'promoter' }, { size: 800 }).subscribe((res) => {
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
    if (type === 'batchQuantity') {
      this.modal.create(SettlementAccountBatchingDetailComponent, { record: item, typeName: type, path: 'promoter' }, { size: 1400 }).subscribe(() => this.reload());
    } else {
      this.modal.create(SettlementAccountPromoterTerminalDetailComponent, { record: item, typeName: type, path: 'promoter' }, { size: 1400 }).subscribe(() => this.reload());
    }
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
