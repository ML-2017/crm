import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { PromoterManagementService } from '../../../../service/promoter-management.service';

@Component({
  selector: 'app-basis-promoter-management-promoter-operation-list',
  templateUrl: './promoter-operation-list.component.html',
})
export class BasisPromoterManagementPromoterOperationListComponent extends TableBasis
  implements OnInit {
  /** 主单数据 */
  record: any = null;
  /** 变更数据 */
  data: any[] = [];
  /** 数据加载状态 */
  loading: boolean = true;

  columns: STColumn[] = [
    { title: '原姓名', index: 'old_name', render: 'old_name' },
    { title: '现姓名', index: 'name', render: 'name' },
    { title: '原手机号', index: 'old_mobile', render: 'old_mobile' },
    { title: '现手机号', index: 'mobile', render: 'mobile' },
    { title: '原身份证', index: 'old_id_card', render: 'old_id_card' },
    { title: '现身份证', index: 'id_card', render: 'id_card' },
    { title: '操作人', index: 'creator.name', render: 'creator' },
    { title: '操作时间', index: 'created_at' },
  ];

  constructor(
    private _injector: Injector,
    private _promoterManagementService: PromoterManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getDataList(this.record.id);
    this.STConfig.page.front = true;
  }

  /** 获取列表数据 */
  getDataList(id: number): void {
    this.loading = true;
    this._promoterManagementService.promoterChangeList({ id: id }).subscribe(res => {
      if (res.code === 0) {
        this.loading = false;
        this.data = res.data;
      }
    });
  }
}
