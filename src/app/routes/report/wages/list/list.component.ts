import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { CacheService } from '@delon/cache';
import { ReportWagesExportComponent } from '../export/export.component';

@Component({
  selector: 'app-report-wages-list',
  templateUrl: './list.component.html',
})
export class ReportWagesListComponent extends TableBasis implements OnInit {
  url: string = '/report/salary_withdraw/list';
  exportUrl: string = '/report/salary_withdraw/export';

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', },
    { title: 'ID', sort: { default: 'descend' }, render: 'id', index: 'id' },
    { title: '计提月度', index: 'plan_at' },
    { title: '营销推广二组应计提金额(元)', index: 'tg_two_amount' },
    { title: '营销推广一组应计提金额(元)', index: 'tg_one_amount' },
    { title: '合计', index: 'total_money' },
  ];

  constructor(
    private _injector: Injector,
    private _cacheService: CacheService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }


  /**
   * 查看
   * @param {any} item
   */
  view(record: any): void {
    this.router.navigate(['/report/wages', record.id]);
  }

  /**
   * 打开生成弹框
   */
  showExport(): void {
    const record = this._cacheService.getNone('wages_edit_val');
    this.modal.createStatic(ReportWagesExportComponent, { record }, { size: 'md' }).subscribe(() => {
      this.reload();
    });
  }

  /** 重写搜索 */
  inputSearch(item: { value: string }): void {
    this.params = Object.assign(this.params, { plan_at: item.value });
    this.reload();
  }
}