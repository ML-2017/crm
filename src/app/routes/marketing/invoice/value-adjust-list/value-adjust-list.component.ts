import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STComponent } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';

@Component({
  selector: 'app-marketing-invoice-value-adjust-list',
  templateUrl: './value-adjust-list.component.html',
})
export class MarketingInvoiceValueAdjustListComponent extends TableBasis implements OnInit {
  url: string = "/uf/sync/fhd/score/list";
  record: any = {};
  /** 发货单列表 */
  fhdList: STComponent;

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '分值', index: 'score' },
    { title: '描述', index: 'desc' },
    { title: '操作者', index: 'creator.name' },
    { title: '创建时间', index: 'created_at' },
    {
      title: '操作',
      buttons: [
        {
          iif: (item) => item._auth.delete,
          text: () => `<span class="red">删除</span>`,
          click: (record) => {
            this._salereqService.fhdScoreRemove([record.id]).subscribe((res) => {
              if(res.code === 0) {
                this.reload();
                this.fhdList.reload();
              }
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    private _salereqService: SalereqService) {
      super(_injector);
    }

  ngOnInit(): void {
    this.listQueryParams = {fhd_id: this.deepGet(this.record, 'id')};
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._salereqService.fhdScoreRemove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
        this.fhdList.reload();
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
