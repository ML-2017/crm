import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { BoardsService } from 'app/service/boards.service';
import { BarChartScoreComponent } from '../../component/charts/bar-chart-score/bar-chart-score.component';
import { PageParam } from 'app/interface/basis.interface';
import { PieChartAnimatComponent } from '../../component/charts/pie-chart-animat/pie-chart-animat.component';
import { formatNumber, formatNumber2str } from 'app/utils/utils-function';

interface UnitInterface {
  /**最小值 */
  min: number;
  /**单位 */
  unit: string;
  /**单位中文 */
  unitI18n: string;
  /** 位  10的 scale 次幂 (保留精度)*/
  scale: number;
}

@Component({
  selector: 'app-boards-kernel-score',
  templateUrl: './score.component.html',
  styleUrls: ['./score.component.less'],
})
export class BoardsKernelScoreComponent implements OnInit {
  //每页展示的数量
  pageNum: number = 7;
  //目标金额数据
  chartData: any[] = [];
  //定时器
  timer: any = null;

  navList: any[] = [
    { label: '当月完成率', value: 'month' },
    { label: '累计完成率', value: 'total' },
    { label: '年度完成率', value: 'year' },
  ];
  nav: 'month' | 'year' | 'total' = this.navList[0].value;

  // 实际指标数组
  actualSalesArr = [];
  // 实际指标单位
  actualSalesUnit = '';
  // 目标指标数组
  targetlSalesArr = [];
  // 目标指标单位
  targetlSalesUnit = '';
  // 百分比
  rate: number;

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('pieChart', { static: true }) pieChart: PieChartAnimatComponent;
  // 目标金额图表
  @ViewChild('chart', { static: true }) chart: BarChartScoreComponent;

  constructor(private _boardsService: BoardsService, private router: Router) { }

  ngOnInit() {
    this.init();
  }

  ngOnDestroy(): void {
    this.clear();
  }

  /**
   * @description: 初始化
   */
  init() {
    this.getList(
      { pi: 1, ps: 100, _sort: 'rateToCompare.descend' },
      { target: this.nav },
      res => {
        const { data, target_total_point, actual_total_point } = res;
        const { arr: arr1, unit: unit1 } = this.number2Arr(
          actual_total_point,
          6,
        );
        const { arr: arr2, unit: unit2 } = this.number2Arr(
          target_total_point,
          6,
        );

        //实际指数
        this.actualSalesArr = arr1;
        this.actualSalesUnit = unit1;
        //目标指数
        this.targetlSalesArr = arr2;
        this.targetlSalesUnit = unit2;

        //判断分母为0 则为100%
        this.rate = target_total_point
          ? Math.floor((actual_total_point / target_total_point) * 100)
          : 100;

        this.chartData = data || [];
        this.resetChartOption();
        this.resetPieChartOption();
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

    this.chart.setEchartOption({
      series: [
        {
          data: depart_data.map(item => {
            return {
              value: Number(item.rateToCompare),
              real: formatNumber2str(Number(item.sales_point_actual)) + '分',
            }
          }),
          label: {
            show: true,
          },
        },
        {
          data: depart_data.map(item => {
            return {
              value: 100,//最大值
              real: formatNumber2str(Number(item.sales_point_target)) + '分',
            }
          }),
          label: {
            show: true,
          },
        },
      ],
      xAxis: { max: 100 },
      yAxis: [
        {
          name: 'name',
          triggerEvent: true, // triggerEvent 允许点击交互
          data: depart_data.map(item => item.name),
        },
        { name: 'sales_money', data: depart_data.map(item => item.rate) },
      ],
    });

    this.bindOnClickChart();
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
   * @description: 获取排行
   */
  getList(
    query: PageParam,
    params: { target: 'month' | 'total' | 'year' },
    callback: Function,
  ) {
    this._serviceLoading = true;

    this._boardsService.getTargetPoint(query, params).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res);
        }
      }
    });
  }

  /**
   * @description: 数字转数组
   * @param {String|Number} num 数值
   * @param {Number} minLen 数组长度
   */
  number2Arr(num: string | number, minLen: number) {
    if (typeof num != 'number') {
      num = Number(num);
    }
    const { value, unitI18n } = formatNumber(num);
    const str = value.toString();
    const len = str.length < minLen ? minLen : str.length;
    let arr = [];
    for (let i = 0; i < len; i++) {
      const item = str[str.length - 1 - i] || 0;
      item == '.' ? arr.unshift('dot') : arr.unshift(item)
    }
    return { arr, unit: unitI18n };
  }

  /**
   * @description: 切换年、月、周
   */
  changeNav(key: 'month' | 'year' | 'total') {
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
