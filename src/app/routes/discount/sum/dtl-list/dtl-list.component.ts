import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STComponent } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { DiscountService } from '../../../../service/discount.service';
import { DiscountSumEditDtlComponent } from '../edit-dtl/edit-dtl.component';

@Component({
  selector: 'app-discount-sum-dtl-list',
  templateUrl: './dtl-list.component.html',
})
export class DiscountSumDtlListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/dtl/list';
  /** 主列表实例 */
  parentSt: STComponent;
  /** 主单传过来的数据 */
  record: any = {};
  /** 操作 */
  operatePromise: Promise<any>;

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '主表ID', index: 'ticket_discount_id' },
    { title: '类型', index: 'type_name' },
    { title: '单号', index: 'data_id', render: 'data_id' },
    {
      title: '单据审批状态', index: 'effect', type: 'badge',
      badge: {
        0: { text: '未生效', color: 'error' },
        1: { text: '已生效', color: 'success' },
      }
    },
    { title: '在途金额', index: 'intheway_amount', key: 'intheway_amount', statistical: { type: 'sum', currency: false } },
    { title: '金额', index: 'amount', render: 'amount', key: 'amount', statistical_amount: { type: 'sum', currency: false } },
    { title: '生效日期', index: 'effect_at' },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '操作',
      width: '0px',
      className: 'text-center text-nowrap',
      fixed: 'right',
      acl: {
        ability: ['ticket_discount.dtl.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(DiscountSumEditDtlComponent, { record }, { size: 400 }).subscribe(() => {
              this.reload();
              this.parentSt.reload();
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private nzModal: NzModalRef,
    private _discountService: DiscountService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.listQueryParams = { ticket_discount_id: this.record.id };
  }

  add(): void {
    this.modal.createStatic(DiscountSumEditDtlComponent, { i: { ticket_discount_id: this.record.id } }, { size: 400 })
      .subscribe(() => {
        this.reload();
        this.parentSt.reload();
      });
  }

  /**
   * 单号查看
   * @param {any} rowdata 行数据
   */
  orderNumView(rowdata: any): void {
    // type等于2[data_id]为销售申请单号,3[data_id]为结算单号
    if (rowdata && this.deepGet(rowdata, 'type') == 2) {
      this.router.navigate(['/marketing/salereq', rowdata.data_id]);
    } else if (rowdata && this.deepGet(rowdata, 'type') == 3) {
      this.router.navigate(['/settlement/apply', rowdata.data_id]);
    } else if (rowdata && this.deepGet(rowdata, 'type') == 4) {
      this.router.navigateByUrl(`/marketing/invoice?autoid=${rowdata.data_id}`);
    }
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._discountService.removeDtl(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
        this.parentSt.reload();
      }
    });
  }

  close() {
    this.nzModal.destroy();
  }
}
