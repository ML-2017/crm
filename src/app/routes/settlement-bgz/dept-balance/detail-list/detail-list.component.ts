import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-settlement-dept-balance-detail-list',
  templateUrl: './detail-list.component.html',
})
export class SettlementDeptBalanceDetailListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/balance/list/dtl';
  record: any;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID'
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '部门ID', index: 'dept_id' },
    { title: '结算单ID', index: 'js_form_id' },
    { title: '类型', index: 'type_name' },
    { title: '金额', index: 'money' },
    { title: '本月结余', index: 'month_balance' },
    { title: '本月支出', index: 'month_pay' },
    { title: '剩余金额', index: 'remain_money' },
    { title: '累计结余', index: 'total_balance' },
  ];

  constructor(
    private _injector: Injector,
    private http: _HttpClient) {
    super(_injector);
  }

  ngOnInit(): void {
    this.listQueryParams = { dept_id: this.deepGet(this, 'record.dept.id'), sys_company_id: this.deepGet(this, 'record.sys_company_id') };
  }

  add(): void {
    // this.modal
    //   .createStatic(FormEditComponent, { i: { id: 0 } })
    //   .subscribe(() => this.st.reload());
  }

}
