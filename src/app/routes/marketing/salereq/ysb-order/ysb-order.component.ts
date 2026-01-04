import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from './../../../table-basis';
import { MainDataService } from '../../../../service/main-data.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { SFSchema } from '@delon/form';

@Component({
  selector: 'app-terminal-manage-detail',
  templateUrl: './ysb-order.component.html',
  styleUrls: ['./ysb-order.component.less'],
})
export class MarketingSalereqYsbOrderComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  /** 销售明细 */
  url: string = null;
  searchSchema: SFSchema = {
    properties: {
    }
  };
  /** 货款 */
  dtlColumns: any[] = [
    { title: '订单号', index: 'order_id' },
    { title: '客户', index: 'order_data.drugstoreName' },
    { title: '商品信息', render: 'appName' },
    { title: '数量', render: 'newQty' },
    { title: '单价', render: 'price' },
    { title: '金额', render: 'newAmount' },
  ];
  constructor(
    private _injector: Injector,
    private modalRef: NzModalRef,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.url = (`/ysbang/list?sale_request_id=${this.record.id}`);
    }
  }

  close() {
    this.modalRef.destroy();
  }
}
