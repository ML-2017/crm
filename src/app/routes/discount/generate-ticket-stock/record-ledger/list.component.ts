import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { DiscountGenerateTicketBargainAdjustDeptEditComponent } from '../../generate-ticket-bargain/adjust-dept/edit.component';

@Component({
  selector: 'app-generate-ticket-stock-record-ledger-list',
  templateUrl: './list.component.html',
})
export class DiscountGenerateTicketStockRecordLedgerListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/final_list_by_code';
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '部门', index: 'dept', render: 'dept' },
    {
      title: '商业公司', index: 'delivery_company.name', render: 'delivery_company',
    },
    {
      title: '商业子公司', index: 'delivery_child_name',
      filter: {
        type: 'keyword',
        key: 'delivery_child_name',
      },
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
    { title: '库存数量', index: 'num' },
    { title: '补差单价', index: 'r_p' },
    { title: '补差金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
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
