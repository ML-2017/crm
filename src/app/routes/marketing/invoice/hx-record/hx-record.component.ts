import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { HKHXService } from '../../../../service/hkhx.service';
import { STColumn, STComponent } from '@delon/abc';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-invoice-hx-record',
  templateUrl: './hx-record.component.html',
})
export class MarketingInvoiceHxRecordComponent extends TableBasis implements OnInit {
  record: any = {};
  url: string;
  /** 父级发货单列表(ST)实例 */
  parent_st: STComponent;

  @ViewChild('st', { static: false }) st: STComponent;

  constructor(
    private _modal: NzModalRef, 
    private _HKHXService: HKHXService,
    private _injector: Injector) {
    super(_injector);
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '90px' },
    { title: '类别', index: 'type_name', width: '90px' },
    { title: '唯一编号', index: 'identifier',  render: 'identifier', width: '100px' },
    { title: '来源单号', index: 'sale_request_id', width: '100px' },
    { title: 'ERP发货单号', index: 'uf_dl_code', width: '100px' },
    { title: 'ERP发货单行编码', index: 'fhd_auto_id', render: 'fhd_auto_id', width: '120px' },
    { title: '发货单同步ID', index: 'fhd_id', render: 'fhd_id', width: '120px' },
    { title: '核销金额', index: 'amount', width: '100px' },
    { title: '创建人', index: 'creator.name', render: 'creator', width: '100px' },
    { title: '核销时间', type: 'date', index: 'created_at', width: '100px' },
    {
      title: '操作',
      fixed: 'right',
      width: '60px',
      buttons: [{
        text: '删除',
        format: item => `<span class="red">删除</span>`,
        pop: {
          title: '确定要删除吗？',
        },
        iif: item => item._auth.delete,
        click: (item) => {
          this._HKHXService.remove([item.id]).subscribe((res) => {
            if(res.code === 0) {
              this.reload();
              this.parent_st.reload();
            }
          });
        }
      }]
    }
  ];

  ngOnInit(): void {
    this.url = `/hkhx/list?fhd_auto_id=${this.record.autoid}`;
  }

  close() {
    this._modal.destroy();
  }
}
