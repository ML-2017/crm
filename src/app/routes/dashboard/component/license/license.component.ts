import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-dashboard-license',
  templateUrl: './license.component.html',
})
export class DashboardLicenseComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/company-bind-sys/warning_list?relation_shipment_company_id=true&relation_30day_expired=true';
  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: 80 },
    { title: '配送公司', render: 'company' },
    { title: '所属公司', index: 'sys_company.alias', width: 80 },
    {
      title: '证照到期日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'end_at',
      render: 'end_at',
      width: 110
    },
    { title: '风险预警', index: 'risk_warning_text', render: 'riskWarning', width: 140 },
  ];

  constructor(
    private _injector: Injector,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.ps = 5
  }
}
