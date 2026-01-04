import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';
import { MenuService } from '../../component/menu/memu.component.service';
import { PageParam } from 'app/interface/basis.interface';
import { BarChartMoneyComponent } from '../../component/charts/bar-chart-money/bar-chart-money.component';
import { PieChartAnimatComponent } from '../../component/charts/pie-chart-animat/pie-chart-animat.component';
import { Router } from '@angular/router';
import { formatNumber2str } from 'app/utils/utils-function';

@Component({
  selector: 'app-boards-kernel-money',
  templateUrl: './money.component.html',
  styleUrls: ['./money.component.less'],
})
export class BoardsKernelMoneyComponent implements OnInit {
  navList: any[] = [
    { label: '当月完成率', value: 'month' },
    { label: '累计完成率', value: 'total' },
    { label: '年度完成率', value: 'year' },
  ];
  nav: 'month' | 'total' | 'year' = this.navList[0].value;
  // 目标金额
  target_money: string;
  // 实际金额
  actual_money: string;
  // 百分比
  rate: number;
  //目标金额数据
  chartData: any[] = [];
  //每页展示的数量
  pageNum: number = 5;
  //计时器
  timer: any = null;

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('chart', { static: true }) chart: BarChartMoneyComponent;
  // 图表
  @ViewChild('pieChart', { static: true }) pieChart: PieChartAnimatComponent;

  constructor(
    private _boardsService: BoardsService,
    private _menuService: MenuService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.init();
  }

  ngAfterViewInit(): void {}

  ngOnDestroy(): void {
    this.clear();
  }

  /**
   * @description: 初始化
   */
  init() {
    this.getTargetList(
      { pi: 1, ps: 100, _sort: 'rateToCompare.descend' },
      { target: this.nav },
      (res: {
        data: any[];
        target_total_money: any;
        actual_total_money: any;
      }) => {
        const { data, target_total_money, actual_total_money } = res;
        this.target_money = formatNumber2str(Number(target_total_money));
        this.actual_money = formatNumber2str(Number(actual_total_money));
        //判断分母为0 则为100%
        if (target_total_money == 0) {
          this.rate = 100;
        } else {
          this.rate = Math.floor(
            (actual_total_money / target_total_money) * 100,
          );
        }

        this.chartData = data || [];
        this.resetPieChartOption();
        this.resetChartOption();
        if (this.chartData.length > this.pageNum) {
          //动态展示数据
          this.timer = setInterval(() => {
            this.chartData.push(this.chartData.shift());
            this.resetChartOption();
          }, 3 * 1000);
        }
      },
    );
  }

  /**
   * @description: 渲染图表
   */
  resetChartOption(): void {
    if (!this.chartData.length) return;

    const depart_data = this.chartData.slice(0, this.pageNum);
    const data = {
      name: [],
      actual_percent: [],
      target_percent: [],
      rate: [],
      actual: [],
      target: [],
    };
    depart_data.map(item => {
      let actual = Number(item.sales_money_actual);
      let target = Number(item.sales_money_target);

      // 判断分母不能为0
      let actual_percent = target ? actual / target : target == 0 ? 1 : 0;

      actual_percent = actual_percent > 1 ? 1 : actual_percent;

      data.actual.push(actual);
      data.target.push(target);

      data.name.push(item.name);
      data.actual_percent.push({ value: actual_percent, real: `${formatNumber2str(actual)}元` });
      data.target_percent.push({ value: 1.03, real: `${formatNumber2str(target)}元` });
      data.rate.push(item.rate);
    });
    this.chart.setEchartOption({
      series: [{ data: data.target_percent }, { data: data.actual_percent }],
      yAxis: [{ data: data.name, triggerEvent: true }, { data: data.rate }],
    });
    this.bindOnClickChart();
  }

  // 绑定自定义单击事件
  bindOnClickChart(): void {
    this.chart.chart.off('click');
    this.chart.chart.on('click', 'yAxis', (params: any) => {
      const { componentType, targetType, value } = params;
      // 判断点击部门坐标轴
      if (componentType == 'yAxis' && targetType == 'axisLabel' && value) {
        const current = this.chartData.filter(item => item.name == value);
        if (current && current.length) {
          const { id, name } = current[0];
          this.router.navigate(['/boards/dept', id], {
            queryParams: { name },
          });
        }
      }
    });
    this.chart.chart.on('click', 'series', (params: any) => {
      const { componentType, seriesType, name: value } = params;
      // 判断点击部门坐标轴
      if (componentType == "series" && seriesType == "bar" && value) {
        const current = this.chartData.filter(item => item.name == value);
        if (current && current.length) {
          const { id, name } = current[0];
          this.router.navigate(['/boards/dept', id], {
            queryParams: { name },
          });
        }
      }
    });
  }

  /**
   * @description: 渲染图表
   */
  resetPieChartOption(): void {
    let rate = this.rate;

    rate = rate > 100 ? 100 : rate;

    this.pieChart.setEchartOption({
      series: [
        {
          data: [
            {
              value: rate,
              itemStyle: {
                color: this.getPieLevelColor(rate),
              },
            },
            {
              value: 100 - rate,
              itemStyle: {
                color: 'rgba(49,171,227,0.3)',
              },
            },
          ],
        },
      ],
    });
  }

  /**
   * @description: 根据数据大小获取环颜色
   */
  getPieLevelColor(value: number): string {
    if (value < 60) {
      return '#fe106e';
    } else if (value < 80) {
      return '#ffb400';
    } else {
      return '#32ca6b';
    }
  }

  /**
   * @description: 获取目标金额
   */
  getTargetList(
    query: PageParam,
    params: { target: 'month' | 'total' | 'year' },
    callback: Function,
  ) {
    this._serviceLoading = true;

    this._boardsService.getTargetAchieve(query, params).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res);
        }
      }
    });
  }

  /**
   * @description: 切换年、月、周
   */
  changeNav(key: 'month' | 'total' | 'year') {
    this.nav = key;
    this.reload();
  }

  /**
   * @description: 清空定时器
   */
  clear() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.chart && this.chart.chart) this.chart.chart.off('click');
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.clear();
    this.init();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.chart.resize();
    this.pieChart.resize();
  }
}
