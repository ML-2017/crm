import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { format } from 'date-fns';

@Component({
  selector: 'app-dashboard-agreement',
  templateUrl: './agreement.component.html',
})
export class DashboardAgreementComponent extends TableBasis implements OnInit {
  url: string = '';
  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      render: 'id',
      width: 50
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      width: 70
    },
    {
      title: '客户',
      render: 'customer',
      width: 100
    },
    {
      title: '配送公司',
      index: 'company.name',
      render: 'company',
    },
    {
      title: '协议类型',
      index: 'type_name',
    },
    {
      title: '是否有效',
      index: 'is_date_valid',
      type: 'yn',
      width: 70
    },
    {
      title: '生效日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'begin_date',
      width: 90
    },
    {
      title: '失效日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'end_date',
      width: 90
    },
    {
      title: '状态',
      render: 'expire_day',
      width: 100
    }
  ];

  constructor(
    private _injector: Injector,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.ps = 5
    this.url = `/agreement/warning_list?relation_shipment_fhd_company=true&is_show_warning=true`
  }
  /**
 * 查看
 * @param {any} item
 */
  view(record: any): void {
    this.router.navigate(['/marketing/saleagreement', record.id], {
      queryParams: this.exportParams,
    });
  }
}
