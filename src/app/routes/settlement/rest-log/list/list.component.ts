import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementRestLogEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementApplyService } from '../../../../service/settlement.service';

@Component({
  selector: 'app-settlement-rest-log-list',
  templateUrl: './list.component.html',
})
export class SettlementRestLogListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/rest_log/list';
  exportUrl: string = '/settlement/rest_log/export';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: { placeholder: '请输入推广人ID' }
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人名称' }
      },
      customer: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员名称' }
      },
      creator: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理名称' }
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
      create_date_from: {
        type: 'string',
        title: '交易起止日期',
        ui: {
          widget: 'date',
          end: 'create_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      create_date_to: {
        type: 'string',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '记录序号', sort: { default: 'descend' }, index: 'id', width: '90px', fixed: 'left' },
    {
      title: '所属公司', width: '100px', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: 'JS单号', index: 'settlement_id', type: 'link',
      click: (record) => {
        this.router.navigate(['/settlement/apply', record.settlement_id]);
      }
    },
    { title: '费用形式', index: 'fy_type_name', render: 'fy_type' },
    { title: '业务员', index: 'customer_name', render: 'customer' },
    { title: '推广人', index: 'promoter_name', render: 'promoter' },
    { title: '原JS日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'settlement_created_at' },
    { title: '区域经理', index: 'creator_name', render: 'creator' },
    { title: '部门名称', index: 'dept_name', renderTitle: 'dept' },
    { title: '剩余尾款', index: 'rest.amount' },
    { title: '是否已JS', index: 'is_flow_finish', type: 'yn' },
    { title: '交易金额', index: 'amount' },
    { title: '尾款JS单日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '备注', index: 'memo' },
    {
      title: '操作',
      width: '0px',
      className: 'text-center',
      fixed: 'right',
      acl: {
        ability: ['settlement.rest_log.edit']
      },
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(SettlementRestLogEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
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
    // 尾款记录[amount<0]的记录标记红色
    this.STConfig.rowClassName = (record: STData, index) => {
      return index % 2 == 0 ? parseFloat(record.amount) < 0 ? 'red' : '' : parseFloat(record.amount) < 0 ? 'red even' : 'even';
    };
  }

  /** 新增 */
  add(): void {
    this.modal.createStatic(SettlementRestLogEditComponent, { i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.restLogRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
