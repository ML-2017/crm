import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { DiscountGenerateTicketBargainAdjustDeptEditComponent } from '../adjust-dept/edit.component';

@Component({
  selector: 'app-generate-ticket-bargain-record-ledger-list',
  templateUrl: './list.component.html',
})
export class DiscountGenerateTicketBargainRecordLedgerListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/final_list_by_code';
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '部门', index: 'dept', render: 'dept' },
    {
      title: '商业公司', index: 'delivery_company.name', render: 'delivery_company',
    },
    {
      title: '货品', index: 'goods.name', render: 'goods',
      filter: {
        type: 'keyword',
        key: 'goods_name',
      },
    },
    {
      title: '规格', index: 'goods.type',
      filter: {
        type: 'keyword',
        key: 'goods_type',
      },
    },
    {
      title: '终端', index: 'terminal.name', render: 'terminal',
      filter: {
        type: 'keyword',
        key: 'terminal_name',
      },
    },
    { title: '数量', index: 'num', key: 'num', statistical: { type: 'sum', currency: false } },
    { title: '金额', index: 'amount' },
    { title: '扣率/单价', index: 'r_p' },
    { title: '票折金额', index: 'ticket_discount_amount', key: 'ticket_discount_amount', statistical: { type: 'sum', currency: false } },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '调整部门',
          click: (record) => {
            let items = [record]
            let ids = [record.id]
            this.modal.create(DiscountGenerateTicketBargainAdjustDeptEditComponent, { i: { id: 0, ids: ids, code: this.listQueryParams.code }, items }, { size: 800 }).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 调整部门 */
  adjustDepartment() {
    const ids: number[] = this.getRowCheckIds();
    let items = this.selectedRows;
    this.modal.create(DiscountGenerateTicketBargainAdjustDeptEditComponent, { i: { id: 0, ids: ids, code: this.listQueryParams.code }, items }, { size: 1000 }).subscribe(() => this.reload());
  }
}
