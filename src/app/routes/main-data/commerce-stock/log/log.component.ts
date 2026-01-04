import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { MainDataService } from '../../../../service/main-data.service';

@Component({
  selector: 'app-main-data-commerce-stock-log',
  templateUrl: './log.component.html',
  styleUrls: ['./log.component.less'],
})
export class MainDataCommerceStockLogComponent implements OnInit {
  record: any = {};
  i: any;

  constructor(
    private modal: NzModalRef,
    private _mainDataService: MainDataService,
  ) {}

  ngOnInit(): void {
    this._mainDataService.getActivityLog({
      delivery_company_id: this.record.delivery_company_id,
      goods_id: this.record.goods_id,
      goods_batch	: this.record.goods_batch,
    }).subscribe((res) => {
      if (res.code === 0) {
        this.i = res.data;
      }
    });
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
