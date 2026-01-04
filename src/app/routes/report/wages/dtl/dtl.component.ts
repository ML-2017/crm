import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';

@Component({
  selector: 'app-report-wages-dtl',
  templateUrl: './dtl.component.html',
})
export class ReportWagesDtlComponent extends TableBasis implements OnInit {
  record: any = {};

  url: string = null;

  columns: STColumn[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '省份', index: 'cdepname' },
    { title: '营销推广二组应计提金额(元)', index: 'tg_two_amount', key: 'tg_two_amount', statistical: { type: 'sum', currency: false } },
    { title: '营销推广一组应计提金额(元)', index: 'tg_one_amount', key: 'tg_one_amount', statistical: { type: 'sum', currency: false } },
    { title: '合计', index: 'total_money', key: 'total_money', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `工资统计(${this.record.id})`;
    }
    this.url = `/report/salary_withdraw/dtl/list?salary_withdraw_id=${this.record.id}`;
  }

  /** 重写搜索 */
  inputSearch(item: { value: string}): void {
    this.params = Object.assign(this.params, { plan_at: item.value });
    this.reload();
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '应计提金额',
        tempUrl: `/report/salary_withdraw/dtl/downloadTpl?salary_withdraw_id=${this.record.id}`,
        fileName: '应计提金额模板',
        url: `/report/salary_withdraw/dtl/import/${this.record.id}`,
      }, { size: 'sm' }).subscribe(() => this.reload());
  }
}
