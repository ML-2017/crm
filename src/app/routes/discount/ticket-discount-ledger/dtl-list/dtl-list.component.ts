import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STComponent, STData } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-discount-ticket-discount-ledger-dtl-list',
  templateUrl: './dtl-list.component.html',
})
export class DiscountTicketDiscountLedgerDtlListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/ledger/dtl/list';
  exportUrl: string = '/ticket_discount/ledger/dtl/export?export_type=1';
  /** 主列表实例 */
  parentSt: STComponent;
  /** 主单传过来的数据 */
  record: any = {};
  /** 操作 */
  operatePromise: Promise<any>;

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    {
      title: '类型', index: 'pay_name',
      filter: {
        key: 'pay_type',
        menus: [
          { text: '收入', value: 1 },
          { text: '支出', value: 2 },
        ],
        multiple: false,
      },
    },
    {
      title: '来源', index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TICKET_DISCOUNT_LEDGER.DTL.TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '来源单据ID', index: 'data_id', type: 'link',
      click: (record: STData) => {
        if (record.type === 4) {
          this.router.navigate(['/marketing/salereq', record.data_id]);
          this.close();
        }
      }
    },
    {
      title: '终端', index: 'terminal_name', render: 'terminal',
      filter: { key: 'terminal_name', type: 'keyword' }
    },
    { title: '日期', index: 'ds_date', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '批号', index: 'c_batch' },
    { title: '数量', index: 'num' },
    { title: '票折金额', index: 'amount' },
    { title: '备注', index: 'memo' },
    { title: '操作人', render: 'creator' },
    { title: '操作时间', index: 'created_at' }
  ];

  constructor(
    private _injector: Injector,
    private nzModal: NzModalRef,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.listQueryParams = { ticket_discount_ledger_id: this.record.id };
  }

  close() {
    this.nzModal.destroy();
  }
}
