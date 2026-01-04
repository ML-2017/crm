import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { promoterChangeNoticeForm } from '../../../../interface/from.interface';
import { filterObjEmpty } from '../../../../utils/utils-function';

@Component({
  selector: 'app-marketing-salerecord-promoter-change-list',
  templateUrl: './promoter-change-list.component.html',
})
export class MarketingSalerecordPromoterChangeListComponent extends TableBasis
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
      format: item => {
        return item.sale_record.status == 0
          ? `${item.sale_record_id}<span class="red ml-xs">废</span>`
          : `${item.sale_record_id}`;
      },
    },
    {
      title: '备案表明细里的ID', index: 'sale_record_dtl_id',
      format: item => {
        return item.sale_record_dtl.status == 0
          ? `${item.sale_record_dtl_id}<span class="red ml-xs">废</span>`
          : `${item.sale_record_dtl_id}`;
      },
    },
    { title: '业务员', render: 'customer' },
    { title: '推广人', render: 'promoter' },
    { title: '区域经理', render: 'creator' },
    { title: '品规', render: 'goods' },
    { title: '终端', render: 'terminals' },
  ];
  params: promoterChangeNoticeForm = {
    status: '',
    customer_name: '',
    promoter_name: '',
    manager_name: '',
    terminal_name: '',
  };
  statusType: any[] = [
    { label: '全部', value: '' },
    { label: '激活', value: 1 },
    { label: '废除', value: 0 },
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
        return this.deepGet(record, 'sale_record_dtl.status') == 0 ? 'disabled-tr-row' : '';
      } else {
        return this.deepGet(record, 'sale_record_dtl.status') == 0 ? 'disabled-tr-row even' : 'even';
      }
    };
  }

  /** 获取列表数据 */
  getDataList(id: number): void {
    this.loading = true;
    this._saleRecordService.promoterChangeNotice(id, filterObjEmpty(this.params)).subscribe(res => {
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
  //搜索
  search(): void {
    this.getDataList(this.main.id);
  }

  /** 重置 */
  reset(): void {
    this.params = {
      status: '',
      customer_name: '',
      promoter_name: '',
      manager_name: '',
      terminal_name: '',
    };
    this.getDataList(this.main.id);
  }
}
