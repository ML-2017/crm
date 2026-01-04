import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementDeptBalanceDetailListComponent } from '../detail-list/detail-list.component';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SettlementDeptBalanceEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-settlement-dept-balance-list',
  templateUrl: './list.component.html',
})
export class SettlementDeptBalanceListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/balance/list';
  exportUrl: string = '/deposit/balance/export';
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      js_form_id: {
        type: 'string',
        title: '结算ID',
        ui: {
          placeholder: '请输入结算ID',
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '结余', index: 'js_balance' },
    { title: '时间', type: 'date', index: 'updated_at' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '最后更新', type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '明细',
          click: (record) => {
            this.modal.create(SettlementDeptBalanceDetailListComponent, { record }, { size: 'lg' }).subscribe();
          }
        }
      ]
    }
  ];

  constructor(
    private _settlementApplyBgzService: SettlementApplyBgzService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementDeptBalanceEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
