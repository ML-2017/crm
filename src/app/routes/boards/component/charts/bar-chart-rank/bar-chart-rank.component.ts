import { formatNumber, formatNumber2str } from 'app/utils/utils-function';
import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-bar-chart-rank',
  templateUrl: './bar-chart-rank.component.html',
  styleUrls: ['./bar-chart-rank.component.less'],
})
export class BarChartRankComponent implements OnInit {
  /** 每个柱子颜色数组 */
  @Input() colors: string[] = [];

  // 随机echartId 避免页面出现重复id的Dom
  echartId: string = Math.random().toFixed(10);

  /** echart构造器*/
  EC: any = echarts as any;

  /** chart*/
  chart: any = null;

  constructor() { }

  ngOnInit() { }

  ngAfterViewInit(): void {
    this.chart = this.EC.init(document.getElementById(this.echartId), null, {
      renderer: 'svg',
    });
    this.renderChart();
  }

  ngOnDestroy(): void {
    // 销毁地图实例
    this.chart && this.chart.dispose();
  }

  /**
   * @description: 渲染Echart
   */
  renderChart(): void {
    const chartOption = {
      grid: {
        containLabel: false,
        top: 0,
        bottom: 0,
        left: 43,
        right: 10,
      },
      xAxis: {
        min: 'dataMin',
        splitLine: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: [
        {
          type: 'category',
          inverse: true,
          axisLine: {
            show: false,
          },
          axisLabel: {
            margin: 0,
            inside: true,
            color: '#ffffff',
            verticalAlign: 'bottom',
            fontSize: 14,
            padding: [0, 0, 10, 0],
          },
          axisTick: {
            show: false,
          },
        },
        {
          type: 'category',
          inverse: true,
          axisLine: {
            show: false,
          },
          axisLabel: {
            inside: true,
            align: 'right',
            color: '#0ca0a0',
            verticalAlign: 'bottom',
            padding: [0, 0, 10, 0],
            fontSize: 14,
            fontWeight: 'bold',
            formatter: (value: any) => {
              return `${formatNumber2str(value,[],true)}元`;
            },
          },
          axisTick: {
            show: false,
          },
        },
      ],
      series: [
        {
          type: 'bar',
          barWidth: 10,
          itemStyle: {
            barBorderRadius: 10,
            color: (params: any) => {
              return this.colors[params.dataIndex] || '#188df0';
            },
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#2378f7' },
                { offset: 0.7, color: '#2378f7' },
                { offset: 1, color: '#83bff6' },
              ]),
            },
          },
          showBackground: true,
          backgroundStyle: {
            color: 'rgba(255, 255, 255, 0.2)',
            barBorderRadius: 10,
          },
        },
        {
          type: 'scatter',
          symbol: (value: any, params: any) => {
            const index = params.dataIndex + 1;
            return index < 6 ? `image://../../../../../../assets/board/rank-${index}.png` : 'image://../../../../../../assets/board/rank-5.png';
          },
          label: {
            show: true,
            fontSize: 14,
            color: '#fff',
            fontWeight: 'bold',
            textBorderColor: 'rgba(0,0,0,0.5)',
            formatter: (params: any) => {
              const index = params.dataIndex + 1;
              return index;
            },
          },
          symbolSize: [27, 28],
          symbolOffset: ['-80%', 0],
          silent: true,
        },
      ],
    };
    this.chart.setOption(chartOption);
  }

  /**
   * @description: 根据数据渲染Echart
   */
  setEchartOption(option: any) {
    this.chart.setOption(option);
  }

  /**
   * @description: 刷新echart尺寸
   */
  resize(): void {
    this.chart && this.chart.resize();
  }
}
