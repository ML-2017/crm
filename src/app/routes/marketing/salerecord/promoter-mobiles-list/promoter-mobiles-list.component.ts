import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-promoter-mobiles-list',
  templateUrl: './promoter-mobiles-list.component.html',
})
export class MarketingSalerecordPromoterMobilesListComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  main: any = null;
  /** 变更数据 */
  data: any[] = [];
  /** 数据加载状态 */
  loading: boolean = true;

  columns: STColumn[] = [
    { title: '序号', index: 'id' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '推广人', index: 'name' },
    { title: '电话', index: 'mobile' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '最后修改人', index: 'updater.name', render: 'updater' },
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
  }

  /** 获取列表数据 */
  getDataList(id: number): void {
    this.loading = true;
    this._saleRecordService.promoterDuplicateMobileList(id).subscribe(res => {
      if (res.code === 0) {
        this.loading = false;
        this.data = res.data;
      }
    });
  }
}
