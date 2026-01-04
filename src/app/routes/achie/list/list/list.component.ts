import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { isEmpty, includes, join } from 'lodash';
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieEditEditComponent } from '../edit/edit.component';
import { AchieService } from 'app/service/achie.service';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { TableConfig } from 'app/interface/component/select-table.interface';
import { assign, pickBy, isNull } from 'lodash';
import { selectTableConfig } from '@shared/components/select-table/select-table.config';
import { _HttpClient } from '@delon/theme';
import { ResponseListData } from 'app/interface/basis.interface';
import { year } from '../../../../utils/utils-function';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
@Component({
  selector: 'app-achie-list-list',
  templateUrl: './list.component.html',
  styleUrls: ['../list.component.less'],
})
export class AchieListListComponent extends TableBasis implements OnInit {
  url: string = null;

  /**判断为顶级部门 */
  isTop: boolean = true;
  /**判断为最后一级部门 */
  isLastLevel: boolean = false;

  /** 查询参数 */
  dept_id: string = null;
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
  depts: any = [];

  /** 请求参数配置 */
  params: { [key: string]: unknown } = {};
  /** table 配置 */
  tableConfig: TableConfig;
  /** 是否显示加载 */
  isLoading: boolean;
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
  /** tabindex */
  activeIndex: number = 0;
  /** 当前页码 */
  piUser: number = 1;
  /** 每页数量 */
  psUser: number = 10;
  /**部门ids */
  deptIds: any = [];
  /**已下达统计 */
  count = {
    //分数
    score: null,
    //金额
    money: null,
    //剩余分数
    diff_score: null,
    //剩余金额
    diff_money: null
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
    { title: '指标类型', index: 'type', render: 'type', left: '0px' },
    { title: '年度', index: 'year' },
    { title: '合计', index: 'year_target', render: 'year_target' },
    { title: '1月', index: 'month_1' },
    { title: '2月', index: 'month_2' },
    { title: '3月', index: 'month_3' },
    { title: '4月', index: 'month_4' },
    { title: '5月', index: 'month_5' },
    { title: '6月', index: 'month_6' },
    { title: '7月', index: 'month_7' },
    { title: '8月', index: 'month_8' },
    { title: '9月', index: 'month_9' },
    { title: '10月', index: 'month_10' },
    { title: '11月', index: 'month_11' },
    { title: '12月', index: 'month_12' },
    {
      title: '操作',
      render: 'options',
      rowspan: 4,
      right: '0px'
    }
  ];

  subColumns: STColumn[] = [
    { title: '部门', index: 'dept_name', rowspan: 2, left: '0px' },
    { title: '年度', index: 'year', rowspan: 2 },
    { title: '指标类型', index: 'type', render: 'type' },
    { title: '合计', index: 'year_target', render: 'year_target' },
    { title: '1月', index: 'month_1' },
    { title: '2月', index: 'month_2' },
    { title: '3月', index: 'month_3' },
    { title: '4月', index: 'month_4' },
    { title: '5月', index: 'month_5' },
    { title: '6月', index: 'month_6' },
    { title: '7月', index: 'month_7' },
    { title: '8月', index: 'month_8' },
    { title: '9月', index: 'month_9' },
    { title: '10月', index: 'month_10' },
    { title: '11月', index: 'month_11' },
    { title: '12月', index: 'month_12' }
  ];

  subUserColumns: STColumn[] = [
    { title: '人员', index: 'user.name', rowspan: 2, left: '0px' },
    { title: '部门', index: 'dept.name', rowspan: 2, left: '0px' },
    { title: '年度', index: 'year', rowspan: 2 },
    { title: '指标类型', index: 'type', render: 'type' },
    { title: '合计', index: 'year_target', render: 'year_target' },
    { title: '1月', index: 'month_1' },
    { title: '2月', index: 'month_2' },
    { title: '3月', index: 'month_3' },
    { title: '4月', index: 'month_4' },
    { title: '5月', index: 'month_5' },
    { title: '6月', index: 'month_6' },
    { title: '7月', index: 'month_7' },
    { title: '8月', index: 'month_8' },
    { title: '9月', index: 'month_9' },
    { title: '10月', index: 'month_10' },
    { title: '11月', index: 'month_11' },
    { title: '12月', index: 'month_12' }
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
    this.params = assign({}, this.params, { pi: this.pi, ps: 9999, dept_id: this.dept_id });
    this.tableConfig = assign({}, selectTableConfig.table, this.tableConfig);
    this.getTreeOptions()
  }
  /** 获取部门树 */
  getTreeOptions(): void {
    let params = {}
    params = {
      show_parents: 1,
      dept_config_name: 'cabin-index-release-achievement'
    }
    this.behavioraIndicatorService.getTreeOptions(params).subscribe(res => {
      if (res.data.length > 0) {
        this.depts = res.data
        this.dept_id = res.data[0].key;
        this.getTableData();
        this.getCountData();
        this.getUserData()
      }
    });
  }
  /**
  * 获取数据
  * @param {[key: string]: unknown} params 请求参数
  */
  getTableData(params: { [key: string]: unknown } = {}): void {
    this.isLoading = true;
    this.params['dept_id'] = this.dept_id;
    this.params['year'] = this.year;
    this._achieService.releaseList(this.filterParams(assign(params, this.params))).subscribe((res) => {
      this.isLoading = false;
      if (res.code === 0) {
        const data = res.data || [];
        this.tableData = [];
        this.subTableData = [];
        // 判断列表中有user_id 则为最后一级部门
        this.isLastLevel = data.some(item => {
          return this.deepGet(item, "user_id");
        });

        data.forEach(element => {
          const saleMan = this.deepGet(element, "user_id");
          if (element.dept_id == this.dept_id && !saleMan) {
            this.tableData.push(element);
          } else {
            if (saleMan) element.dept_name = element.name;
            this.subTableData.push(element);
          }
        });

        //判断为最后一级部门 则子表为人员的指标
        if (this.isLastLevel) {
          this.subColumns[0].title = "人员";
        } else {
          this.subColumns[0].title = "部门";
        }

        if (this.tableData.length) {
          this.columns[0].title = this.tableData[0].dept_name;
          // this.columns[1].title = `${this.year}年`;
          // this.subColumns[3].title = `${this.year}年`;
        } else {
          this.columns[0].title = "指标类型";
        }
        this.total = res.count;
      }
    });

  }

  /**获取人员数据 */
  getUserData(params: { [key: string]: unknown } = {}): void {
    this._achieService.getUserList(this.filterParams(assign(params, this.params))).subscribe((res) => {
      if (res.code === 0) {
        this.subUserTableData = []
        this.subUserTableData = res.data
      }
    });
  }
  /**
  * tab改变
  */
  tabSelectChange(tab): void { }
  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, (v => !isNull(v) && v !== ''));
  }


  /** 新增 */
  add(): void {
    //反查
    let i: any = null;
    if (this.isTop && this.tableData.length) {
      i = this.tableData;
    }
    this.modal.create(AchieEditEditComponent, {
      record: {
        dept_id: this.dept_id,
        //预留字段公司id 暂时默认为1
        sys_company_id: 1,
      },
      i
    }, { size: 'md' }).subscribe(() => this.reload());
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


  /**确认指标 */
  sure(id: number, index: number): void {
    const ids = this.tableData.map(m => m.id).join(",")
    this._achieService.confirm(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**确认指标 */
  release(item): void {
    this.importFile(item.dept_id);

    // 待开发内容
    // this.modal.create(AchieListReleaseComponent, {}, { size: 'sm' }).subscribe(() => this.reload());

  }

  /**获取下达统计 */
  getCountData(): void {
    this._achieService.getCount({ dept_id: this.dept_id, year: this.year }).subscribe((res) => {
      if (res.code === 0) {
        this.count = Object.assign({}, res.data)
      }
    });
  }


  /** 导入 */
  importFile(deptId: string): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '下达业绩指标',
        tempUrl: '/cabin/index_release/downloadTpl',
        fileName: '下达业绩指标配置模板',
        url: `/cabin/index_release/import`,
        uploadParams: { 'dept_id': deptId }
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }

  /**刷新table */
  reload(): void {
    this.params['pi'] = 1;
    this.getTableData();
    this.getCountData();
    this.getUserData()
  }

  /** 年份选项变更回调 */
  yearChange(): void {
    this.params['pi'] = 1;
    this.getTableData();
    this.getCountData();
    this.getUserData()
  }
}
