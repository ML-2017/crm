import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { DiscountService } from '../../../../service/discount.service';

@Component({
  selector: 'app-generate-ticket-bargain-affirm-ticket-discount-list',
  templateUrl: './list.component.html',
})
export class DiscountGenerateTicketBargainAffirmTicketDiscountListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/list_by_code';
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id' },
    {
      title: '商业名称', index: 'delivery_company.name', render: 'delivery_company',
      filter: {
        type: 'keyword',
        key: 'delivery_company_name',
      },
    },
    {
      title: '商业分子公司', index: 'delivery_child.name', render: 'delivery_child',
      filter: {
        type: 'keyword',
        key: 'delivery_child_name',
      },
    },
    {
      title: '货品名称', index: 'goods.name', render: 'goods',
      filter: {
        type: 'keyword',
        key: 'goods_name',
      },
    },
    { title: '规格', index: 'goods.type' },
    {
      title: '终端', index: 'terminal.name', render: 'terminal',
      filter: {
        type: 'keyword',
        key: 'terminal_name',
      },
    },
    { title: '配送日期', index: 'ddate' },
    { title: '批号', index: 'c_batch' },
    { title: '数量', index: 'num' },
    { title: '销售金额', index: 'amount' },
    { title: '票折计算模式', index: 'type' },
    { title: '扣率/单价', index: 'r_p' },
    {
      title: '操作',
      width: '80px',
      fixed: 'right',
      buttons: [
        {
          text: () => `<span class="text-red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (item) => {
            let params = {
              code: this.listQueryParams.code,
              ids: [item.id]
            }
            this._discountService.ticketDiscountRemove(params).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    let params = {
      code: this.listQueryParams.code,
      ids: ids
    }
    this._discountService.ticketDiscountRemove(params).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
