import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { TableConfig } from '../../../../interface/component/select-table.interface';
import { assign, pickBy, isNull } from 'lodash';
import { ResponseListData } from 'app/interface/basis.interface';
import { selectTableConfig } from '@shared/components/select-table/select-table.config';
import { ReportService } from 'app/service/report.service';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-report-accrual-dtl-table',
  templateUrl: './dtl-table.component.html',
  styleUrls: ['./dtl-table.component.less'],
})
export class ReportAccrualDtlTableComponent implements OnInit {
  /** 配置请求url */
  @Input() url: string;
  /** 导出url */
  @Input() exportUrl: string;
  /** 文件名 */
  @Input() title: string;
  /** 请求参数配置 */
  @Input() params: { [key: string]: unknown } = {};
  /** 主id */
  @Input() id: number;
  /** tab名 */
  @Input() navTab: string;

  /** 是否显示加载 */
  isLoading: boolean;
  /** 表头 */
  tableColumn: any[];
  /** table 数据 */
  tableData: any[];
  /** isLoadingOne 默认数据 */
  isLoadingOne = false;

  constructor(
    private _http: _HttpClient,
    private _reportService: ReportService,
    private modal: NzModalRef,
  ) {}

  ngOnInit() {
    this.params = assign({}, this.params);
    this.getTableData();
  }

  /**
   * 获取数据
   * @param {[key: string]: unknown} params 请求参数
   */
  getTableData(params: { [key: string]: unknown } = {}): void {
    this.isLoading = true;
    this._http
      .get(this.url, this.filterParams(assign(params, this.params)))
      .subscribe((res: ResponseListData) => {
        this.isLoading = false;
        this.tableData = res.data || [];
        this.tableColumn = this.tableData[0];
        if (this.tableData.length > 1) {
          this.tableData.splice(0, 1);
        }
      });
  }

  /** 设置行类名 */
  defaultRowClassName(item, i): string {
    const isdisabled = item.disabled ? 'disabled' : '';
    return i % 2 ? `${isdisabled} even` : isdisabled;
  }

  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, v => !isNull(v) && v !== '');
  }

  /** 重新生成数据 */
  rebuildData(): void {
    this.isLoadingOne = true;
    let types = [];
    types.push(this.navTab);
    let params = {
      id: this.id,
      types,
    };
    this._reportService.regenerateData(params).subscribe(res => {
      if (res.code === 0) {
        this.isLoadingOne = false;
        this.modal.destroy(true);
      }
    });
  }
}
