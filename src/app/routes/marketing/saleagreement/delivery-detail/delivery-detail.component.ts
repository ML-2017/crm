import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-marketing-saleagreement-delivery-detail',
  templateUrl: './delivery-detail.component.html',
})
export class MarketingSaleagreementDeliveryDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  pageType: string = ''
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '销售申请单号', render: 'sale_request_id' },
    { title: '销售申请细单ID', index: 'id' },
    { title: '单据状态', index: 'sale_request.flow_status_name' },
    { title: '创建日期', index: 'sale_request.created_at' },
    { title: '发货日期', index: 'sale_request.delivery_at', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '客户名称', render: 'customer' },
    { title: '配送公司', render: 'company' },
    { title: '区域经理', render: 'creator' },
    { title: '部门名称', render: 'dept' },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.pageType === 'agreement') {
      this.url = `/sale_request/dtl/list?loan_agreement_id=${this.record.id}`
    } else {
      this.url = `/sale_request/dtl/list?agreement_dtl_id=${this.record.id}`
    }

  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/marketing/salereq', data.sale_request_id]);
    this._modal.destroy();
  }

}
