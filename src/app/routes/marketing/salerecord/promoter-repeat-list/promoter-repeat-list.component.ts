import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-promoter-repeat-list',
  templateUrl: './promoter-repeat-list.component.html',
})
export class MarketingSalerecordPromoterRepeatListComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  main: any = null;
  /** 变更数据 */
  data: any[] = [];
  /** 数据加载状态 */
  loading: boolean = true;
  isVisible = false;
  currentTerminal: any[] = [];
  columns: STColumn[] = [
    {
      title: '备案表编码',
      index: 'sale_record_id',
    },
    {
      title: '备案表明细里的ID',
      index: 'sale_record_dtl_id',
      format: item => {
        return item.status == 0
          ? `${item.id}<span class="red ml-xs">废</span>`
          : `${item.id}`;
      },
    },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '业务员', index: 'customer_name', render: 'customer' },
    { title: '终端', render: 'terminals' }
  ];

  constructor(
    private _injector: Injector,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getDataList(this.main.id);
    this.STConfig.page.front = true;
    this.STConfig.rowClassName = (record: STData, index) => {
      if (index % 2 == 0) {
        return this.deepGet(record, 'status') == 0
          ? 'disabled-tr-row'
          : '';
      } else {
        return this.deepGet(record, 'status') == 0
          ? 'disabled-tr-row even'
          : 'even';
      }
    };
  }

  /** 获取列表数据 */
  getDataList(id: number): void {
    this.loading = true;
    this._saleRecordService.promoterRepeat(id).subscribe(res => {
      if (res.code === 0) {
        this.loading = false;
        this.data = res.data;
      }
    });
  }
  /**查看更多 */
  openTerminalModal(item: any): void {
    this.currentTerminal = item;
    this.isVisible = true;
  }

  handleCancel(): void {
    this.isVisible = false;
  }
}
