import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzTreeNode } from 'ng-zorro-antd';
import { AchieService } from 'app/service/achie.service';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { TableConfig } from 'app/interface/component/select-table.interface';
import { assign, pickBy, isNull } from 'lodash';
import { _HttpClient } from '@delon/theme';
import { filterObjEmpty } from '../../../../utils/utils-function';
import { selectTableConfig } from '@shared/components/select-table/select-table.config';
import { format } from 'date-fns';
import store from 'store';
import { first } from 'lodash';

@Component({
  selector: 'app-achie-work-daily-list',
  templateUrl: './list.component.html',
  styleUrls: ['../list.component.less'],
})
export class AchieWorkDailyListComponent extends TableBasis implements OnInit {
  /** 权限范围 */
  scope: any = store.get('currentRole').scope;
  /** 当前用户 */
  currentUser: any = store.get('user');
  // 年份
  year: number = new Date().getFullYear();
  exportUrl = '/sales_behavior/work_daily_report/pc/statistics_export'
  /** 左侧部门 */
  personnel = [];
  /**时间筛选状态 */
  intraday = true
  /** 请求参数配置 */
  params: any = {
    user_name: '',
    work_date_start: '',
    work_date_end: '',
    bus_name: '',
    dept_id: null
  };
  // 日期时段
  dateRange: any
  /** table 配置 */
  tableConfig: TableConfig;
  /** 是否显示加载 */
  isLoading: boolean;
  /** table 数据 */
  tableData: any[];
  /** 总页数 */
  total: number = 0;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 15;
  /** 当前页码 */
  pageIndex = 1;
  /**部门id */
  dept_id = null
  size = 'small';
  bordered = true;

  searchSchema: SFSchema = {};
  /**时间段数据 */
  columns: STColumn[] = [
    { title: '事业部', index: 'bus_name', },
    { title: '所属部门', index: 'dept_name', },
    { title: '工号', index: 'staff_no', },
    { title: '姓名', index: 'user_name', },
    { title: '职位', index: 'position', },
    { title: '', render: 'collect' },
  ];





  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
    public behavioraIndicatorService: BehavioralIndicatorService,
    private _http: _HttpClient
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.tableConfig = assign({}, selectTableConfig.table, this.tableConfig);
    this.queryOTCPersonnel();
  }

  /**
   * 获取用户所在部门树
   */
  /** 查询OTC人员 */
  queryOTCPersonnel(): void {
    let params = {}
    let dept_ids = this.currentUser.assist_depts.map(m => m.id);
    dept_ids.push(this.currentUser.dept_id)
    params = {
      'dept_ids[]': dept_ids,
      show_parents: 0
    }
    // this.behavioraIndicatorService.getTreeOptions(params).subscribe(res => {
    //   this.personnel = res.data
    //   this.params.dept_id = res.data[0].key
    //   this.dept_id = res.data[0].key
    //   this.getTableData()
    // });
    this._achieService.getWorkDeptList(params).subscribe(res => {
      this.personnel = res.data
      this.params.dept_id = res.data[0].key
      this.dept_id = res.data[0].key
      this.getTableData()
    });
  }
  /**
  * 获取数据
  * @param {} params 请求参数
  */
  getTableData(): void {
    this.isLoading = true;
    this._achieService.getWorkDailyList(this.filterParams(this.params)).subscribe((res) => {
      this.isLoading = false;
      if (res.code === 0) {
        const data = res.data;
        this.tableData = data;
        this.total = res.count;
      }
    });

  }

  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, (v => !isNull(v) && v !== ''));
  }

  /** 点击选择部门 */
  changeDept(node: NzTreeNode): void {
    if (node && node.key && node.key != this.params.dept_id) {
      const id = node.key;
      this.params.dept_id = id;
      this.dept_id = id;
      this.searchReset()
    }
  }

  changePageIndex(pageIndex) {
    this.pi = pageIndex;
    this.params.pi = pageIndex
    this.getTableData();
  }
  changePageSize(pageSize) {
    this.ps = pageSize;
    this.params.ps = pageSize;
    this.getTableData();
  }

  searchFrom() {
    if (this.params.work_date_start && this.params.work_date_end) {
      this.intraday = false
      this.pi = 1;
      this.params.pi = 1
      this.getTableData()
    } else {
      this.pi = 1;
      this.params.pi = 1
      this.getTableData()
      this.intraday = true
    }

  }
  searchReset() {
    this.params.bus_name = ""
    this.params.user_name = ""
    this.params.work_date_start = ""
    this.params.work_date_end = ""
    this.dateRange = []
    this.pi = 1;
    this.params.pi = 1
    this.getTableData()
    this.intraday = true
  }
  onChangeDate(value) {
    if (value.length > 0) {
      this.params.work_date_start = format(value[0], 'YYYY-MM-DD')
      this.params.work_date_end = format(value[1], 'YYYY-MM-DD')
    } else {
      this.params.work_date_start = ''
      this.params.work_date_end = ''
    }

  }
}
