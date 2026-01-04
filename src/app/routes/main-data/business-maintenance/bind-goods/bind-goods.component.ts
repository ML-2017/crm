import { Component, OnInit, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { GoodsService } from '../../../../service/goods.service';
import { MainDataService } from '../../../../service/main-data.service';
import { TransferItem, NzTransferComponent } from 'ng-zorro-antd';

@Component({
  selector: 'app-bind-goods',
  templateUrl: './bind-goods.component.html',
})
export class MainDataBindGoodsComponent implements OnInit {
  url: string = '/alias/flow_record/getFhdListById';
  record: any = null;
  params: any = {
    pi: 1,
    ps: 6000,
    status: 1
  };
  showSearch: boolean = true;
  data: TransferItem[] = [];
  @ViewChild('transfer', { static: false }) transfer: NzTransferComponent;

  constructor(
    private _modal: NzModalRef,
    private _goodsService: GoodsService,
    private _mainDataService: MainDataService) { }

  ngOnInit(): void {
    this.getBindGoods(this.record.id, (items) => {
      const ids: number[] = items.map(m => m.goods_id);
      this.queryGoodsBaseData(this.params, (data) => {
        data.forEach((item, key) => {
          if (ids.includes(item.key)) {
            data[key].direction = 'right';
          }
        });
        this.data = data;
      });
    });
  }

  /**
   * 获取绑定货品信息
   * @param {number} id 二级商业ID
   */
  getBindGoods(id: number, callback: Function): void {
    this._mainDataService.getBindGoods({ id: id, pi: this.params.pi, ps: this.params.ps }).subscribe((res) => {
      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * 获取数据货品基本信息
   * @param {any} params
   */
  queryGoodsBaseData(params: any, callback?: Function): void {
    this._goodsService.getGoodsDataTransfer(params).subscribe((data) => {
      if (Array.isArray(data)) {
        if (typeof callback === 'function') {
          callback(data);
        }
      }
    });
  }

  convertItems(items: TransferItem[]): TransferItem[] {
    return items.filter(i => !i.hide);
  }

  save(): void {
    const goods_ids: number[] = this.transfer.rightDataSource.map(m => m.key);
    this._mainDataService.bindGoodsBusinessMaintenance(this.record.id, goods_ids).subscribe((res) => {
      if (res.code === 0) {
        this._modal.close(true);
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
