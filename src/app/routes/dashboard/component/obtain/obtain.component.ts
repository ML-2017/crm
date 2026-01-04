import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-dashboard-obtain',
  templateUrl: './obtain.component.html',
})
export class DashboardObtainComponent extends TableBasis implements OnInit {
  url: string = '/agreement/loan/warning_list?return_status=0';
  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '50px', },
    { title: '所属公司', index: 'sys_company.name', width: 70 },
    { title: '客户', render: 'customer', width: 100 },
    { title: '配送公司', render: 'company' },
    { title: '货品', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    {
      title: '借支日期', index: 'created_at', type: 'date',
      dateFormat: 'YYYY-MM-DD', width: 90
    },
    {
      title: '预计归还日期', index: 'expect_return_date', render: 'expect_return_date', type: 'date',
      dateFormat: 'YYYY-MM-DD', width: 100
    },
    { title: '归还状态', index: 'return_status', type: 'yn', yn: { truth: 1 }, width: 70 },
  ];

  constructor(
    private _injector: Injector,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.ps = 5
  }

  /** 判断是否超期 */
  getDateClass(date) {
    return (
      new Date(`${date} 23:59`).getTime() >
      Date.now()
    );
  }
}
