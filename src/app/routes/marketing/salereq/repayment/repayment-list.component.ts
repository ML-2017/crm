import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzMessageService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';
import { BondService } from '../../../../service/bond.service';
import { MarketingSalereqHxComponent } from '../hx/hx.component';

@Component({
  selector: 'app-marketing-salereq-repayment-list',
  templateUrl: './repayment-list.component.html',
})
export class MarketingSalereqRepaymentListComponent extends TableBasis implements OnInit {
  url: string = '/sale_request/hkhx/list';
  record: any = {};

  searchSchema: SFSchema = {};

  /** 货款 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID', index: 'id', key: 'id',
      statistical: { type: 'sum', currency: false },
    },
    { title: '类别', index: 'type_name' },
    { title: '唯一编码', index: 'identifier', render: 'identifier' },
    {
      title: '可使用金额', index: 'source.no_hx_money', key: 'source.no_hx_money',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '本单使用金额', index: 'amount', key: 'amount',
      statistical: { type: 'sum', currency: false }, render: 'amount'
    },
    { title: '区域经理', index: 'source.manager_name', render: 'manager' },
    { title: '部门', index: 'source.dept_name', render: 'dept' },
  ];


  constructor(
    private _injector: Injector,
    public message: NzMessageService,
    private _bondService: BondService,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.scroll = { x: 'max-content' };
  }

  /** 新增 */
  add(record): void {
    this.modal
      .createStatic(
        MarketingSalereqHxComponent,
        { record: record },
        { size: 1100, includeTabs: true },
      )
      .subscribe(() => this.reload());
  }
  /**
   * 修改本单可使用金额
   */
  editDtlChange(amount: any, id: number): void {
    this._salereqService.editHkhx(id, amount).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**
  * 跳转路由查询指定电汇ID
  * @param {number} id
  */
  dhclick(id: number): void {
    this.router.navigate(['recognition/paymentconfirmlist'], { queryParams: { id: id, pi: 1 } });
  }
  /**
 * 跳转路由查询指定承兑ID
 * @param {number} id
 */
  cdclick(id: number): void {
    this.router.navigate(['recognition/honorcheckitem'], { queryParams: { id: id, pi: 1 } });
  }
  /**
   * 跳转路由查询指定期初ID
   * @param {number} id
   */
  qcclick(id: number): void {
    this.router.navigate(['recognition/beginbalance'], { queryParams: { id: id, pi: 1 } });
  }
  /**
   * 跳转路由查询指定转款ID
   * @param {number} id
   */
  zkclick(id: number): void {
    this.router.navigate(['/transfers/transfer'], { queryParams: { keyword: id, pi: 1 } });
  }
  /**删除货款 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removePaymentItem(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
