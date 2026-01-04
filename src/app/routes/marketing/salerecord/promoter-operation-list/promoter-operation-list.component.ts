import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-promoter-operation-list',
  templateUrl: './promoter-operation-list.component.html',
})
export class MarketingSalerecordPromoterOperationListComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  main: any = null;
  /** 变更数据 */
  data: any[] = [];
  /** 数据加载状态 */
  loading: boolean = true;

  columns: STColumn[] = [
    { title: '序号', index: 'id' },
    { title: '联系人', index: 'name' },
    { title: '原电话', index: 'old_mobile' },
    { title: '新电话', index: 'mobile' },
    { title: '最后修改人', index: 'creator.name', render: 'creator' },
    { title: '变更时间', index: 'created_at' },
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
    this._saleRecordService.promoterOperationList(id).subscribe(res => {
      if (res.code === 0) {
        this.loading = false;
        this.data = res.data;
      }
    });
  }
}
