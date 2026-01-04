import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
@Component({
  selector: 'app-settlement-jc-standing-book-detail',
  templateUrl: './detail.component.html',
})
export class SettlementApplyJcStandingBookDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '结算月度', index: 'apply_date' },
    {
      title: 'JS单ID', index: 'settlement_id',
      type: 'link',
      click: (record) => {
        this.router.navigate(['/settlement-jc/apply', record.settlement_id], { queryParams: this.exportParams });
        this.nzmodal.close();
      }
    },
    { title: '销售申请单号', index: 'sale_request_id', render: 'sale_request_id' },
    { title: '基内JS数量', index: 'basis_sales', key: 'basis_sales', statistical: { type: 'sum', currency: false } },
    { title: '基外JS数量', index: 'promotion_sales', key: 'promotion_sales', statistical: { type: 'sum', currency: false } },
    { title: '创建人', index: 'creator.name' },
    { title: '创建日期', index: 'created_at' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/centralized_procurement/ledger/ledger_dtl_list?task_terminal_ledger_id=${this.record.id}`
  }
  /**关闭 */
  close() {
    this.nzmodal.close();
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/marketing/salereq', this.deepGet(data, 'fhd.sale_request_id')], { queryParams: this.exportParams });
    this.nzmodal.close();
  }
}
