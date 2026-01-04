import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { first } from 'lodash';
import { year } from '../../../../utils/utils-function';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { AchieThreeTerminalSomEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-achie-three-terminal-som-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class AchieThreeTerminalSomListComponent
  extends TableBasis
  implements OnInit {
  url = `/user`;
  exportUrl = '/cabin/index_release/exportBehaviorAchievementList';
  exportParams: any = {};
  dept_id: number = this.cacheService.getNone('ddl')['DEPT_SZD'][0].value;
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
  // 左侧人员加载loading
  loading: boolean = false;
  // 左侧人员列表
  personnel: any[] = [];
  // 当前选中的人员
  currentSelectPerson: any = {};
  // 表格数据
  data: any = {};
  //是否是部门
  isDept: boolean = true;
  //页面显示
  isShowPage: boolean = false;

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
    { title: '标准', index: 'standard', rowspan: 2 },
    { title: '子项', index: 'children', rowspan: 2 },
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
    this.loading = true;
    let params = {
      pi: 1,
      ps: 999
    }
    this.behavioraIndicatorService.getSZDList(params).subscribe(res => {
      this.loading = false;
      if (res.code === 0) {
        this.personnel = res.data.reverse();
        this.personnel.unshift({
          dept_id: this.dept_id,
          name: "第三终端事业部",
          isDept: true
        })
        this.currentSelectPerson = first(this.personnel);
        if (Array.isArray(this.personnel) && this.personnel.length > 0) {
          this.behaviorAchievement();
        }
      }
    });
  }

  /** 查询行为指标达成 */
  behaviorAchievement(): void {
    let params: any = {
      user_id: this.currentSelectPerson.name === '第三终端事业部' ? 0 : this.currentSelectPerson.id,
      dept_id: this.currentSelectPerson.name === '第三终端事业部' ? this.currentSelectPerson.dept_id : 0,
      year: this.year,
    };
    this.exportParams = params;
    this.behavioraIndicatorService
      .behaviorAchievementList(params)
      .subscribe(res => {
        if (res.code === 0) {
          this.data = res.data;
          this.isShowPage = true
        }
      });
  }

  /** 点击左侧例表 */
  listItemChange(item: any): void {
    if (item.isDept) {
      this.isDept = true
    } else {
      this.isDept = false
    }
    this.isShowPage = false
    this.currentSelectPerson = item;
    this.behaviorAchievement();
  }

  /** 年份选项变更回调 */
  yearChange(): void {
    this.behaviorAchievement();
  }

  /** 月份 */
  get generateMonth(): number[] {
    return Array.from({ length: 12 }, (_, i) => i + 1);
  }

  behaviorTargetConfig(): void {
    this.modal
      .createStatic(
        AchieThreeTerminalSomEditComponent,
        { i: { id: 0 }, year: this.year },
        { size: 'md' },
      )
      .subscribe(() => this.behaviorAchievement());
  }
}
