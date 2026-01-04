import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ddlService } from '../../../../service/ddl.service';
import { GroupCompanyEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-group-company-list',
  templateUrl: './list.component.html',
})
export class GroupCompanyListComponent extends TableBasis implements OnInit {
  url: string = '/company/list';
  synchroLoading: boolean;

  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '名称',
        }
      },
      keyword: {
        type: 'string',
        title: '键',
        ui: {
          placeholder: '键',
        }
      },
    }
  };

  constructor(
    private _ddl: ddlService,
    private _injector: Injector) {
    super(_injector);
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', sort: { default: 'descend' }, type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '公司名称', index: 'name' },
    { title: '别名', index: 'alias' },
    { title: 'ERP所属公司', index: 'organize.name', render: 'organize' },
    { title: '公司属性', index: 'type_name' },
    { title: '资金管理', index: 'need_fund_manage', render: 'need_fund_manage' },
    { title: '库存管理', index: 'need_stock_manage', render: 'need_stock_manage' },
    { title: '更新日期', index: 'updated_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm:ss' },
    {
      title: '操作',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(GroupCompanyEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        }]
    }
  ];

  ngOnInit(): void { }

  /** 同步 */
  synchro(): void {
    this.synchroLoading = true;
    this._ddl.syncCompany().subscribe(() => {
      this.synchroLoading = false;
    });
  }

  /**
   * 批量删除
   */
  batchRemove(): void {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._ddl.batchRemove(ids).subscribe((res) => {
      this.reload();
    });
  }
}
