import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzTreeNode, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieService } from 'app/service/achie.service';
import { TableConfig } from 'app/interface/component/select-table.interface';
import { assign, pickBy, isNull } from 'lodash';
import { selectTableConfig } from '@shared/components/select-table/select-table.config';
import { year } from '../../../../utils/utils-function';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { format } from 'date-fns';
import store from 'store';
interface listItem {
  id: number,             // 部门名称
  user_id: number,             // 部门名称
  dept_name: string,       // 部门名称
  user_name: string,       // 人员名称
  type: string,           // 金额|分数
  year_total: string,          // 年度总值
  sum_total: string,           // 总达成总值
  year: string | number,                // 年度
  month_1: string,             // 1月
  month_2: string,             // 2月
  month_3: string,             // 3月
  month_4: string,             // 4月
  month_5: string,             // 5月
  month_6: string,             // 6月
  month_7: string,             // 7月
  month_8: string,             // 8月
  month_9: string,             // 9月
  month_10: string,            // 10月
  month_11: string,            // 11月
  month_12: string,            // 12月
  disable: boolean         //数据是否有效
}

@Component({
  selector: 'app-achie-reach-list',
  templateUrl: './list.component.html',
  styleUrls: ['../list.component.less'],
})

export class AchieReachListComponent extends TableBasis implements OnInit {
  url: string = null;

  /**判断为顶级 */
  isTop: boolean = true;
  /**判断为最后一级部门 */
  isLastLevel: boolean = false;

  /** 查询参数 */
  dept_id: string = null;
  /** 当前用户 */
  currentUser: any = store.get('user');
  // 年份
  year: number = new Date().getFullYear();
  // 年份列表
  yearOptions: Array<{ label: string; value: string | number }> = year(
    this.year - 4,
    this.year + 4,
  ).map(m => ({
    label: `${m}年`,
    value: m,
  }));

  /** 部门 */
  depts: any = []

  /** 请求参数配置 */
  params: { [key: string]: unknown } = {};
  /** table 配置 */
  tableConfig: TableConfig;
  /** 是否显示加载 */
  isLoading: boolean;
  /** 是否显示加载 */
  isLoadingUser: boolean;
  /** table 数据 */
  tableData: any[];
  /** table 数据 */
  subTableData: any[];
  /**人员数据 */
  subUserTableData: any[];
  /** 总页数 */
  total: number = 0;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 10;
  /** 当前页码 */
  piTwo: number = 1;
  /** 每页数量 */
  psTwo: number = 10;
  /** 当前页码 */
  piThree: number = 1;
  /** 每页数量 */
  psThree: number = 10;
  /** 当前页码 */
  piFour: number = 1;
  /** 每页数量 */
  psFour: number = 10;

  /** tabindex */
  activeIndex: number = 0;
  /** tabindex */
  activeIndexOne: number = 0;
  /** tabindex */
  activeIndexTwo: number = 0;

  treeLoading = false
  /**已下达统计 */
  count: object = {
    //分数
    score: null,
    //金额
    money: null
  }

  searchSchema: SFSchema = {
    properties: {
      dept_id: {
        title: '产品销售部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        }
      },
    }
  }

  columns: STColumn[] = [
    { title: '部门', index: 'dept_name', rowspan: 5, left: '0px' },
    { title: '年度', index: 'year', rowspan: 5, render: 'year' },
    { title: '指标', index: 'type', render: 'type', align: 'center' },
    { title: '全年完成', index: 'year_total', render: 'detail' },
    { title: '累计完成', index: 'sum_total', render: 'detail' },
    { title: '1月', index: 'month_1', render: 'detail' },
    { title: '2月', index: 'month_2', render: 'detail' },
    { title: '3月', index: 'month_3', render: 'detail' },
    { title: '4月', index: 'month_4', render: 'detail' },
    { title: '5月', index: 'month_5', render: 'detail' },
    { title: '6月', index: 'month_6', render: 'detail' },
    { title: '7月', index: 'month_7', render: 'detail' },
    { title: '8月', index: 'month_8', render: 'detail' },
    { title: '9月', index: 'month_9', render: 'detail' },
    { title: '10月', index: 'month_10', render: 'detail' },
    { title: '11月', index: 'month_11', render: 'detail' },
    { title: '12月', index: 'month_12', render: 'detail' },
  ];
  subColumns: STColumn[] = [
    { title: '部门', index: 'dept_name', rowspan: 5, left: '0px' },
    { title: '年度', index: 'year', rowspan: 5, render: 'year' },
    { title: '指标', index: 'type', render: 'type', align: 'center' },
    { title: '全年完成', index: 'year_total', render: 'detail' },
    { title: '累计完成', index: 'sum_total', render: 'detail' },
    { title: '1月', index: 'month_1', render: 'detail' },
    { title: '2月', index: 'month_2', render: 'detail' },
    { title: '3月', index: 'month_3', render: 'detail' },
    { title: '4月', index: 'month_4', render: 'detail' },
    { title: '5月', index: 'month_5', render: 'detail' },
    { title: '6月', index: 'month_6', render: 'detail' },
    { title: '7月', index: 'month_7', render: 'detail' },
    { title: '8月', index: 'month_8', render: 'detail' },
    { title: '9月', index: 'month_9', render: 'detail' },
    { title: '10月', index: 'month_10', render: 'detail' },
    { title: '11月', index: 'month_11', render: 'detail' },
    { title: '12月', index: 'month_12', render: 'detail' },
  ];


  subUserColumns: STColumn[] = [
    { title: '人员', index: 'user_name', rowspan: 5, left: '0px' },
    { title: '部门', index: 'dept_name', rowspan: 5, left: '0px' },
    { title: '年度', index: 'year', rowspan: 5 },
    { title: '指标', index: 'type', render: 'type', align: 'center' },
    { title: '全年完成', index: 'year_total', render: 'detail' },
    { title: '累计完成', index: 'sum_total', render: 'detail' },
    { title: '1月', index: 'month_1', render: 'detail' },
    { title: '2月', index: 'month_2', render: 'detail' },
    { title: '3月', index: 'month_3', render: 'detail' },
    { title: '4月', index: 'month_4', render: 'detail' },
    { title: '5月', index: 'month_5', render: 'detail' },
    { title: '6月', index: 'month_6', render: 'detail' },
    { title: '7月', index: 'month_7', render: 'detail' },
    { title: '8月', index: 'month_8', render: 'detail' },
    { title: '9月', index: 'month_9', render: 'detail' },
    { title: '10月', index: 'month_10', render: 'detail' },
    { title: '11月', index: 'month_11', render: 'detail' },
    { title: '12月', index: 'month_12', render: 'detail' },
  ];
  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
    public behavioraIndicatorService: BehavioralIndicatorService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.params = assign({}, this.params, { pi: this.pi, ps: 9999, dept_id: this.dept_id });
    this.tableConfig = assign({}, selectTableConfig.table, this.tableConfig);
    this.getTreeOptions()
  }
  /** 获取部门树 */
  getTreeOptions(): void {
    let params = {}
    let dept_ids = this.currentUser.assist_depts.map(m => m.id);
    dept_ids.push(this.currentUser.dept_id)
    params = {
      'dept_ids[]': dept_ids,//assist_depts+  []
      show_parents: 0,
      dept_config_name: 'cabin-index-release-achievement',
      show_children: 0
    }
    this.behavioraIndicatorService.getTreeOptions(params).subscribe(res => {
      if (res.data.length > 0) {
        this.depts = res.data
        this.dept_id = res.data[0].key;
        this.getTableData();
        this.achievementUserList()
      }
    });
  }
  /**
  * tab改变
  */
  tabSelectChange(tab): void {
    this.getTableData();
    this.achievementUserList()
  }

  /** 年份选项变更回调 */
  yearChange(): void {
    this.getTableData();
    this.achievementUserList()
  }
  /**
  * 获取数据
  * @param {[key: string]: unknown} params 请求参数
  */
  getTableData(params: { [key: string]: unknown } = {}): void {
    this.isLoading = true;
    this.params['dept_id'] = this.dept_id;
    this.params['year'] = this.year;
    // type 1:金额|2:分数
    this.params['type'] = (this.activeIndex == 0 ? 2 : 1);
    this._achieService.achievementCountList(this.filterParams(assign(params, this.params))).subscribe((res) => {
      this.isLoading = false;
      if (res.code === 0) {
        const data = res.data;
        const subArr = data.sub_list || [];
        //数据量比较大 避免切换部门接口延迟hack
        if (data.id && data.id != this.dept_id) return;

        this.tableData = this.setFormatItemList(data);
        this.subTableData = [];
        subArr.map(item => {
          this.subTableData = this.subTableData.concat(this.setFormatItemList(item));
        })
        // 判断列表中有user_id 则为最后一级部门
        this.isLastLevel = subArr.some(item => {
          return this.deepGet(item, "user_id");
        });
        //判断为最后一级部门 则子表为人员的指标
        if (this.isLastLevel) {
          this.subColumns[0].title = "人员";
        } else {
          this.subColumns[0].title = "部门";
        }
        // if (this.tableData.length) this.columns[2].title = `${this.year}年`;
        // if (this.subTableData.length) this.subColumns[2].title = `${this.year}年`;
      }
    });
  }


  /**获取人员数据 */
  achievementUserList(params: { [key: string]: unknown } = {}): void {
    this.isLoadingUser = true;
    this.subUserTableData = []
    this.treeLoading = true
    this._achieService.achievementUserList(this.filterParams(assign(params, this.params))).subscribe((res) => {
      if (res.code === 0) {
        this.isLoadingUser = false;
        let data = res.data
        if (data.length > 0) {
          data.forEach(ele => {
            ele.user_name = ele.user.name
          });
        }
        res.data.map(item => {
          this.subUserTableData = this.subUserTableData.concat(this.setFormatItemList(item));
        })
        this.treeLoading = false
      }
    });
  }


  /**
   * 查看详情
   * @param {any} item
   */
  view(record: any, key: string): void {
    if (record.type == "target" || (record.type == "rate" && record[key] == "0%")) {
      return
    }
    const { year } = this;
    const { id, user_id } = record;
    let month = "";
    if (key.indexOf('month_') > -1) {
      month = format(year + '-0' + Number(key.replace('month_', '')) + '', 'YYYY-MM');
    }
    //分值
    if (this.activeIndex == 0) {
      if (id) {
        if (id != 27) {
          this.router.navigate(['/achie/performance-score'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 1 }) });
        } else {
          this.router.navigate(['/achie/performance-score'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 0 }) });
        }
      } else {
        this.router.navigate(['/achie/performance-score'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 1 }) });
      }
    } else {
      //金额
      if (id) {
        if (id != 27) {
          this.router.navigate(['/achie/performance-money'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 1 }) });
        } else {
          this.router.navigate(['/achie/performance-money'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 0 }) });
        }
      } else {
        this.router.navigate(['/achie/performance-money'], { queryParams: this.filterParams({ dept_id: id, user_id, date: month, is_count_performance: 1 }) });
      }
    }
  }

  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, (v => !isNull(v) && v !== ''));
  }

  /** 点击选择部门 */
  changeDept(node: NzTreeNode): void {
    if (node && node.key && node.key != this.dept_id) {
      const id = node.key;
      this.isTop = node.level == 0;
      this.dept_id = id;
      this.reload();
    }
  }

  /**
  * 当前页码改版时的回调函数
  * @param {number} pi 当前页码
  */
  onPageIndexChange(pi: number): void {
    this.params['pi'] = pi;
    this.getTableData();
    this.achievementUserList()
  }

  /**
   * 页数改变时的回调函数
   * @param {number} ps 每页显示数量
   */
  onPageSizeChange(ps: number): void {
    this.params['ps'] = ps;
    this.getTableData();
    this.achievementUserList()
  }

  /**刷新table */
  reload(): void {
    this.params['pi'] = 1;
    this.getTableData();
    this.achievementUserList()
  }

  /**
   * @description: 处理返回数据 生成列表
   * @param {Array} arr
   */
  setFormatItemList(res: any): listItem[] {
    const list: listItem[] = [];
    const sales_trend = res.trend || [];
    const dept_name = res.dept_name || res.name || res.dept.name || "";
    const id = res.id || "";
    const user_id = res.user_id || "";
    const user_name = res.user_name || "";
    const basis_diff = res.basis_diff || "";
    const target_diff = res.target_diff || "";
    list.push(assign({}, this.setFormatItem(sales_trend, 'target'), { dept_name, id, user_id, user_name }));
    list.push(assign({}, this.setFormatItem(sales_trend, 'basis'), { dept_name, id, user_id, user_name }));
    list.push(assign({}, this.setFormatItem(sales_trend, 'total'), { dept_name, id, user_id, user_name }));
    list.push(assign({}, this.setFormatItem(sales_trend, 'rate'), { dept_name, id, user_id, user_name }));
    list.push(assign({}, this.setFormatItem(sales_trend, 'basis_rate'), { dept_name, id, user_id, user_name }));
    return list;
  }

  /**
   * @description: 处理返回数据 生成列表item
   * @param {Array} arr
   */
  setFormatItem(arr: any[], totalKey: string): listItem {
    let obj: listItem = {
      id: null,                  //部门id
      user_id: null,             //部门id
      dept_name: null,           // 部门名称
      user_name: null,           // 人员名称
      type: null,                // 1:金额|2:分数
      year: null,                 //年度
      year_total: null,           // 年度达成总值
      sum_total: null,            // 总达成总值
      month_1: null,              // 1月
      month_2: null,              // 2月
      month_3: null,              // 3月
      month_4: null,              // 4月
      month_5: null,              // 5月
      month_6: null,              // 6月
      month_7: null,              // 7月
      month_8: null,              // 8月
      month_9: null,              // 9月
      month_10: null,             // 10月
      month_11: null,             // 11月
      month_12: null,             // 12月
      disable: false,            // 数据是否有效
    };
    if (arr.length) {
      arr.map((item, index) => {
        //当前字段值
        // const value = totalKey == 'rate' || totalKey == 'basis_rate' ? item[totalKey] + '%' : item[totalKey];
        const value = item[totalKey];
        //判断为月份
        if (item.month && typeof item.month == 'string' && item.month.split("-").length > 1) {
          //生成月份
          let keyNum: any;
          let key: string;
          //键
          keyNum = item.month ? item.month.split("-")[1] : '';
          keyNum = keyNum && Number(keyNum);
          key = `month_${keyNum}`;
          obj[key] = value || null;
        } else {
          if (item.month == 'total') obj['sum_total'] = value;
          if (item.month == this.year) obj['year_total'] = value;
        }
      });
    } else {
      //无数据 则数据无效
      obj['disable'] = true;
    }
    //类型
    obj.type = totalKey;
    //年度
    obj.year = this.year;

    return obj;
  }
  getNum(value) {
    let one = Number(value.split('/')[0])
    let two = Number(value.split('/')[1])
    return [one, two]
  }
}

