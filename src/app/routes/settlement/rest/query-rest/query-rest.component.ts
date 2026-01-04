import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-settlement-rest-query-rest',
  templateUrl: './query-rest.component.html',
})
export class SettlementRestQueryRestComponent extends TableBasis implements OnInit {
  record: any = {};
  url: string = null;

  constructor(
    private nzModal: NzModalRef,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '记录序号', sort: { default: 'descend' }, index: 'id' },
    {
      title: 'JS单号', index: 'settlement_id', type: 'link',
      click: (item) => {
        this.router.navigate(['/settlement/apply', item.settlement_id]);
      }
    },
    { title: '费用形式', render: 'fy_type' },
    { title: '业务员', index: 'customer_name' },
    { title: '推广人', index: 'promoter_name' },
    { title: '原JS日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '区域经理', index: 'creator_name' },
    { title: '部门名称', index: 'dept_name' },
    // { title: '剩余尾款', sort: true, index: 'amount' },
    { title: '是否已JS', index: 'is_flow_finish', type: 'yn' },
    { title: '交易金额', sort: true, index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '尾款JS单日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '备注', index: 'memo' },
  ];

  ngOnInit(): void {
    this.url = `/settlement/rest_log/list?promoter_id=${this.record.promoter_id}&sys_company_id=${this.record.sys_company.id}&dept_id=${this.record.dept_id}`
  }

  close() {
    this.nzModal.destroy();
  }
}
