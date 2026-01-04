import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementAccountPromoterListComponent } from '../promoter/promoter.component';
import { SettlementAccountInvoiceListComponent } from '../invoice/invoice.component';
import { SettlementAccountTerminalListComponent } from '../terminal/terminal.component';
@Component({
  selector: 'app-settlement-settlement-account-list',
  templateUrl: './list.component.html',
})
export class SettlementAccountListComponent extends TableBasis implements OnInit {
  // 推广人
  @ViewChild(' pomoterList', { static: true })
  pomoterList: SettlementAccountPromoterListComponent;
  // 发货单
  @ViewChild(' invoiceList', { static: true })
  invoiceList: SettlementAccountInvoiceListComponent;
  // 终端
  @ViewChild(' terminalList', { static: true })
  terminalList: SettlementAccountTerminalListComponent;
  url: string = '/settlement/list';
  /** 当前标签下标 */
  tabIndex: number = 0;
  /** 标签 */
  tabs: any[] = [
    { name: '推广人' },
    { name: '发货单' },
    { name: '终端' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
  /**
 * 标签页当前激活
 * @param {number} index
 */
  tabSelectIndexChange(index: number): void { }
}
