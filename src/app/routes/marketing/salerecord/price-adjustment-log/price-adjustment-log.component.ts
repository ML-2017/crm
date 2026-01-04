import { Component, OnInit, Injector } from '@angular/core';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { NzModalRef } from 'ng-zorro-antd';
import { MarketingSalerecordTerminalsModalComponent } from '../terminals-modal/terminals-modal.component';
@Component({
  selector: 'app-marketing-salerecord-price-adjustment-log',
  templateUrl: './price-adjustment-log.component.html',
  styleUrls: ['./price-adjustment-log.component.less'],
})
export class MarketingSalerecordPriceAdjustmentLogComponent extends ViewBasis
  implements OnInit {
  record: any = {};
  mainRecord: any = {};
  i: any = {};
  url: string = '';
  isLoading = false;
  /** 用标记新旧数据对比 */
  isChangeVisible: boolean;
  /** 终端全选是否选中 */
  allTerminalSelected: boolean = false;
  /** 终端全选状态 */
  indeterminate: boolean = false;
  constructor(
    private _injector: Injector,
    private _saleRecordService: SaleRecordService,
    private nzModal: NzModalRef,
  ) {
    super(_injector);
  }

  /** 备案信息 */
  basicColumns: SVColumn[] = [
    { title: '货品', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '一级推广供价', index: 'price_1' },
    { title: '二级推广供价', index: 'price_2' },
    { title: '三级推广供价', index: 'price_3' },
    { title: '四级推广供价', index: 'price_4' },
    { title: '五级推广供价', index: 'price_5' },
    {
      title: '终端',
      index: 'terminals',
      render: 'terminals',
    },
  ];
  /** 调价日志 */
  priceColumns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      width: '60px',
    },
    { title: '原中标价', render: 'old_bid_price' },
    { title: '现中标价', render: 'new_bid_price' },
    { title: '原开单扣率', render: 'old_delivery_rate' },
    { title: '现开单扣率', render: 'new_delivery_rate' },
    { title: '原出票价', render: 'old_ticket_price' },
    { title: '现出票价', render: 'new_ticket_price' },
    { title: '原有无票折', render: 'old_has_discount' },
    { title: '现有无票折', render: 'new_has_discount' },
    { title: '原票折扣率', render: 'old_discount_rate' },
    { title: '现票折扣率', render: 'new_discount_rate' },
    { title: '原与客户JS价', render: 'old_deal_price' },
    { title: '现与客户JS价', render: 'new_deal_price' },
    { title: '调价说明', index: 'change_price_desc' },
    { title: '调价人', render: 'user' },
    { title: '调价时间', index: 'created_at' },
  ];


  ngOnInit(): void {
    this.initHttpRequest();
  }

  /** 刷新数据 */
  refresh(): void {
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void { }

  /** 下一条 */
  next(): void { }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.i = this.record
    this.url = `/sale_record/dtl/change_price_record/list?sale_record_dtl_id=${this.record.id}`;
  }
  close() {
    this.nzModal.destroy();
  }

  /** 打开终端列表 */
  openTerminalModal(e, item): void {
    e.stopPropagation();
    e.preventDefault();
    this.modal
      .createStatic(
        MarketingSalerecordTerminalsModalComponent,
        {
          i: { id: 0 },
          st: this.st,
          record: item,
          isChangeVisible: this.isChangeVisible,
          allTerminalSelected: this.allTerminalSelected,
          indeterminate: this.indeterminate,
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }
}
