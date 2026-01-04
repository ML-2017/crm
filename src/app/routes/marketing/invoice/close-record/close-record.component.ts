import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STComponent } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';

@Component({
  selector: 'app-marketing-invoice-close-record',
  templateUrl: './close-record.component.html',
})
export class MarketingInvoiceCloseRecordComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/fhd/close/list';
  record: any = {};
  /** 发货单列表 */
  fhdList: STComponent;

  constructor(
    private _modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService) {
    super(_injector);
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '关闭数量', index: 'quantity' },
    { title: '描述', index: 'desc' },
    { title: '操作者', index: 'creator.name' },
    { title: '创建时间', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '60px',
      buttons: [
        {
          iif: (item) => this.deepGet(item, '_auth.delete'),
          text: () => `<span class="red">删除</span>`,
          click: (record) => {
            this._salereqService.fhdCloseRemove([record.id]).subscribe((res) => {
              if(res.code === 0) {
                this.reload();
                this.fhdList.reload();
              }
            });
          }
        }
      ]
    },
  ];

  ngOnInit(): void {
    this.params['fhd_id'] = this.deepGet(this.record, 'id');
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._salereqService.fhdCloseRemove(ids).subscribe((res) => {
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
