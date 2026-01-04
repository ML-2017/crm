import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { isEmpty, includes, join } from 'lodash';
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieService } from 'app/service/achie.service';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { TableConfig } from 'app/interface/component/select-table.interface';
import { assign, pickBy, isNull } from 'lodash';
import { selectTableConfig } from '@shared/components/select-table/select-table.config';
import { _HttpClient } from '@delon/theme';
import { ResponseListData } from 'app/interface/basis.interface';
import { year } from '../../../../utils/utils-function';
import store from 'store';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';


@Component({
  selector: 'app-achie-terminal-dev-target-execute-list',
  templateUrl: './list.component.html',
  styleUrls: ['../list.component.less'],
})
export class AchieTerminalDevTargetExecuteListComponent extends TableBasis implements OnInit {
  url: string = null;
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
  /**判断为顶级部门 */
  isTop: boolean = true;
  /**判断为最后一级部门 */
  isLastLevel: boolean = false;

  /** 部门 */
  depts: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 权限范围 */
  scope: any = store.get('currentRole').scope;
  /** 当前用户 */
  currentUser: any = store.get('user');
  /** 查询参数 */
  dept_id: string = ''
  dept_name: string = ''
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
  /** 总页数 */
  total: number = 0;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 100;

  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
    public behavioraIndicatorService: BehavioralIndicatorService,
    private _http: _HttpClient
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.dept_id = this.settingsService.user.dept_id
    this.params.dept_id = this.settingsService.user.dept_id
    this.dept_name = this.settingsService.user.dept_name;
    this.params.year = this.year
    this.tableConfig = assign({}, selectTableConfig.table, this.tableConfig);
    this.getTableData()
    this.queryOTCPersonnel();
  }
  /** 查询OTC人员 */
  queryOTCPersonnel(): void {
    let params = {}
    let dept_ids = this.currentUser.assist_depts.map(m => m.id);
    dept_ids.push(this.currentUser.dept_id)
    params = {
      'dept_ids[]': dept_ids,//assist_depts+  []
      show_parents: this.scope == 1 ? 0 : 1, //0不显示父级 1 显示
    }
    this.behavioraIndicatorService.getTreeOptions(params).subscribe(res => {
      this.depts = res.data
    });
  }
  /**
  * 获取数据
  * @param {[key: string]: unknown} params 请求参数
  */
  getTableData(params: { [key: string]: unknown } = {}): void {
    this.isLoading = true;
    this._achieService.getAchievementList(this.params).subscribe((res) => {
      this.isLoading = false;
      if (res.code === 0) {
        const data = res.data || [];
        this.tableData = [];
        this.subTableData = []
        this.tableData = data.dept_achievement
        if (data.child_achievement.length > 0) {
          data.child_achievement.forEach(ele => {
            ele.rowSpan = 0
            if (ele.achievement_data.length > 0) {
              ele.achievement_data.forEach(element => {
                if (element.typesData.length > 0) {
                  ele.rowSpan += element.typesData.length
                  element.typesData.forEach(value => {
                    value.achievement = value.devData[0].achievement
                    value.plan = value.devData[0].plan
                    value.target = value.devData[0].target
                  });
                }
              });
            }
          });
        }
        this.subTableData = data.child_achievement
      }
    });
  }

  /** 点击选择部门 */
  changeDept(node: NzTreeNode): void {
    if (node && node.key && node.key != this.dept_id) {
      this.dept_name = node.title
      const id = node.key;
      this.isTop = node.level == 0;
      this.dept_id = id;
      this.params.dept_id = id
      this.reload();
    }
  }
  /** 年份选项变更回调 */
  yearChange(): void {
    this.params.year = this.year
    this.getTableData();
  }

  /**刷新table */
  reload(): void {
    this.getTableData();
  }
}
