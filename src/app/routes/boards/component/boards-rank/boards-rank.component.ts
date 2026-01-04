import {
  Component,
  Input,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';
import { BarChartRankComponent } from '../../component/charts/bar-chart-rank/bar-chart-rank.component';
import { MoneyRank } from '../../boards.interface';

@Component({
  selector: 'app-boards-component-boards-rank',
  templateUrl: './boards-rank.component.html',
  styleUrls: ['./boards-rank.component.less'],
})
export class BoardsRankComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};

  navList: any[] = [
    { label: '本年', value: 'year' },
    { label: '本月', value: 'month' },
    { label: '本周', value: 'week' },
  ];
  nav: 'year' | 'month' | 'week' = this.navList[0].value;

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  // 排行图表
  @ViewChild('chart', { static: true }) chart: BarChartRankComponent;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit() {
    this.resetChartOption();
  }

  ngAfterViewInit(): void {}

  /**
   * @description: 渲染图表
   */
  resetChartOption(): void {
    this.getRankList({ time: this.nav, ...this.data }, (data: any[]) => {
      this.rankList = data;
      let nameArr = [];
      let sumArr = [];
      let minArr = [];
      let minValue = 0;
      data.map(item => {
        const value = item.sales_money || item.sales_money_sum || 0;
        if (value < minValue) minValue = value;
      });
      data.map(item => {
        minArr.push(minValue);
        nameArr.push(item.cstname || item.name);
        sumArr.push(item.sales_money || item.sales_money_sum || 0);
      });

      this.chart.setEchartOption({
        series: [{ data: sumArr }, { data: minArr }],
        yAxis: [{ data: nameArr }, { data: sumArr }],
      });
    });
  }

  /**
   * @description: 获取排行
   */
  getRankList(params: object, callback: Function) {
    this._serviceLoading = true;
    this._boardsService
      .rankList(this.url, { pi: 1, ps: 5 }, params)
      .subscribe(res => {
        this._serviceLoading = false;

        if (res.code === 0) {
          if (typeof callback === 'function') {
            let data = res.data || [];
            callback(data);
          }
        }
      });
  }

  /**
   * @description: 切换年、月、周
   */
  changeNav(key: 'year' | 'month' | 'week') {
    this.nav = key;
    this.resetChartOption();
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.resetChartOption();
  }

  /**
   * @description: 重载组件
   */
  resize() {
    this.chart.resize();
  }
}
