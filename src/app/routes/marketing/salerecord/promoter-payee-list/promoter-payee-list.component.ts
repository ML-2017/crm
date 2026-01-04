import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SaleRecordService } from '../../../../service/salerecord.service';

@Component({
  selector: 'app-marketing-salerecord-promoter-payee-list',
  templateUrl: './promoter-payee-list.component.html',
})
export class MarketingSalerecordPromoterPayeeListComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  main: any = null;
  /** 变更数据 */
  data: any[] = [];
  /** 数据加载状态 */
  loading: boolean = true;

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    {
      title: '推广人',
      index: 'sale_record.promoter.name',
      render: 'sale_record.promoter',
    },
    {
      title: '业务员',
      index: 'sale_record.customer_name',
      render: 'sale_record',
    },
    {
      title: '区域经理',
      index: 'sale_record.creator.name',
      render: 'sale_record.creator',
    },
    { title: '收款人', index: 'name' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '银行账号', index: 'bank_account' },
    { title: '备案号', index: 'sale_record_id' },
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
    this._saleRecordService.promoterDuplicatePayeeList(id).subscribe(res => {
      if (res.code === 0) {
        this.loading = false;
        this.data = res.data;
      }
    });
  }
}
