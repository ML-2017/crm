import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementAccountBatchingDetailComponent } from '../batching-detail/batching-detail.component';
import { SettlementAccountPromoterTerminalDetailComponent } from '../promoter-terminal-detail/promoter-terminal-detail.component';
import { SettlementAccountFlowSelectComponent } from '../flow-select/flow-select.component';
import { SettlementAccountAddStatementComponent } from '../add-statement/add-statement.component';
@Component({
  selector: 'app-settlement-account-terminal-list',
  templateUrl: './terminal.component.html',
})
export class SettlementAccountTerminalListComponent extends TableBasis implements OnInit {
  url: string = '/drug_flow/formal/list_by_terminal';
  exportUrl: string = '/drug_flow/formal/export_list_by_terminal';
  /** 流向数据 */
  flowData: any[] = [];
  isVisible: boolean = false;
  @ViewChild('addStatement', { static: true })
  addStatement: SettlementAccountAddStatementComponent;
  record: any;

  searchSchema: SFSchema = {
    properties: {
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' }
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
    { title: '终端名称', render: 'terminal' },
    { title: '终端性质', index: 'terminal_type_name' },
    { title: '省市区', render: 'region' },
    { title: '货品', index: 'goods.name', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '流向数量', render: 'flow_quantity', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '历史已结(盒)', render: 'historySettled', index: 'settled_qty', key: 'settled_qty', statistical: { type: 'sum', currency: false } },
    { title: '流程中数量(盒)', render: 'inProcessQuantity', index: 'settling_qty', key: 'settling_qty', statistical: { type: 'sum', currency: false } },
    { title: '未结数量(盒)', render: 'unsettledQuantity', index: 'unsettled_qty', key: 'unsettled_qty', statistical: { type: 'sum', currency: false } },
    { title: '压批数量(盒)', render: 'batchQuantity', index: 'batch_qty', key: 'batch_qty', statistical: { type: 'sum', currency: false } },
    {
      title: '可结数量(盒)', index: 'settlement_qty', key: 'settlement_qty', statistical: { type: 'sum', currency: false },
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
            this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: record, type: 'terminal' }, { size: 800 }).subscribe((res) => {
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

  ngOnInit(): void { }

  /**判断是否能生成结算单 */
  get canAddSettlement(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(item =>
      item.sys_company_id === this.selectedRows[0].sys_company_id
      && item._auth.settlement === true);
  }

  /**选择流向 */
  selectFlow(): void {
    this.modal.create(SettlementAccountFlowSelectComponent, { i: { id: 0 }, record: this.selectedRows[0], type: 'terminal' }, { size: 800 }).subscribe((res) => {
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
      this.modal.create(SettlementAccountBatchingDetailComponent, { record: item, typeName: type, path: 'terminal' }, { size: 1400 }).subscribe(() => this.reload());
    } else {
      this.modal.create(SettlementAccountPromoterTerminalDetailComponent, { record: item, typeName: type, path: 'terminal' }, { size: 1400 }).subscribe(() => this.reload());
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
