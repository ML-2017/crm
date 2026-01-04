import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { first } from 'lodash';
import { year } from '../../../../utils/utils-function';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { AchieSecondControlTargetEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import store from 'store';
import { transformAliasTypeSelect } from '../../../../utils/utils-function';


@Component({
  selector: 'app-achie-second-control-target-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class AchieSecondControlTargetListComponent
  extends TableBasis
  implements OnInit {
  url = `/user`;
  exportUrl = '/cabin/index_release/exportBehaviorAchievementList';
  exportParams: any = {};
  /** 权限范围 */
  scope: any = store.get('currentRole').scope;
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
  // 加载loading
  loading: boolean = false;
  // 左侧人员列表
  personnel: any[] = [];
  // 当前选中的人员
  currentSelectPerson: any = {};
  // 表格数据
  data: any;
  // 表格原始数据
  dataInfo: any;
  //选中的部门人员
  deptUser: any;
  //选中的selectId
  selectId: any
  textName: 'target'
  widthConfig: string[] = [
    '60px',
    '160px',
    '100px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
    '40px',
  ];

  columns: STColumn[] = [
    { title: '标准', index: 'category', rowspan: 2 },
    { title: '子项', index: 'type', rowspan: 2 },
    { title: '指标值', index: 'target_text', rowspan: 2 },
    { title: '1月', index: 'month_0_total', complent: 'month_0_complent' },
    { title: '2月', index: 'month_1_total', complent: 'month_1_complent' },
    { title: '3月', index: 'month_2_total', complent: 'month_2_complent' },
    { title: '4月', index: 'month_3_total', complent: 'month_3_complent' },
    { title: '5月', index: 'month_4_total', complent: 'month_4_complent' },
    { title: '6月', index: 'month_5_total', complent: 'month_5_complent' },
    { title: '7月', index: 'month_6_total', complent: 'month_6_complent' },
    { title: '8月', index: 'month_7_total', complent: 'month_7_complent' },
    { title: '9月', index: 'month_8_total', complent: 'month_8_complent' },
    { title: '10月', index: 'month_9_total', complent: 'month_9_complent' },
    { title: '11月', index: 'month_10_total', complent: 'month_10_complent' },
    { title: '12月', index: 'month_11_total', complent: 'month_11complent' },
    { title: '合计', index: 'month_12_total' },
  ];

  constructor(
    private _injector: Injector,
    public behavioraIndicatorService: BehavioralIndicatorService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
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
      this.personnel = res.data
      this.currentSelectPerson = first(this.personnel);
      this.selectId = first(this.personnel).key
      if (Array.isArray(this.personnel) && this.personnel.length > 0) {
        this.behaviorAchievement();
      }
    });
  }

  /** 查询行为指标达成 */
  behaviorAchievement(): void {
    let params: any = {
      user_id: this.scope == 1 ? this.currentUser.id : 0,
      dept_id: this.scope != 1 ? this.currentSelectPerson.key : 0,
      year: this.year,
      isSecondControlTarget: true
    };
    this.exportParams = params;
    this.loading = true;
    this.behavioraIndicatorService
      .behaviorAchievementList(params)
      .subscribe(res => {
        if (res.code === 0) {
          this.data = res.data;
          this.dataInfo = res.data
          this.loading = false;
        } else {
          this.loading = false;
        }
      });
  }

  /** 点击左侧例表 */
  changeDept(item: any): void {
    this.selectId = item.origin.key
    this.currentSelectPerson = item.origin;
    this.deptUser = null
    this.behaviorAchievement();
  }

  /** 年份选项变更回调 */
  yearChange(): void {
    this.deptUser = null
    this.behaviorAchievement();
  }

  //部门人员选择回调
  deptUserChange(): void {
    if (this.deptUser) {
      this.dataInfo.forEach(ele => {
        if (ele.id == this.deptUser) {
          this.data = [ele]
        }
      });
    } else {
      this.data = this.dataInfo
    }

  }
  /** 月份 */
  get generateMonth(): number[] {
    return Array.from({ length: 12 }, (_, i) => i + 1);
  }

  behaviorTargetConfig(): void {
    this.modal
      .createStatic(
        AchieSecondControlTargetEditComponent,
        { i: { id: 0 }, year: this.year },
        { size: 'md' },
      )
      .subscribe(() => this.behaviorAchievement());
  }
}
