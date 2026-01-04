import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalService } from 'ng-zorro-antd';

@Component({
  selector: 'app-marketing-underwriting-task-delivery-dtl',
  templateUrl: './delivery-dtl.component.html',
})
export class MarketingUnderwritingTaskDeliveryDtlComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '发货单号', index: 'fhd.id' },
    { title: '销售申请单号', index: 'sale_request_id', render: 'sale_request_id' },
    {
      title: '省份', index: 'sale_request.sendto_province_name',
    },
    { title: '客户名称', index: 'customer', render: 'customer' },
    { title: '商业配送公司', index: 'company', render: 'company' },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '部门名称', index: 'dept', render: 'dept' },
    { title: '发货日期', index: 'sale_request.delivery_at' },
    { title: '发货数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/goods/stock-allocation/dtl/batch/list?stock_allocation_dtl_id=${this.record.id}`
  }

  //查看销售申请单
  checkSaleRequest(id) {
    this.router.navigate(['/marketing/salereq', id]);
    this._modalService.closeAll();
  }
}
