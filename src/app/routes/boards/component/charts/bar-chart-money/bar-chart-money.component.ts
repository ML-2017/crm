import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-bar-chart-money',
  templateUrl: './bar-chart-money.component.html',
  styleUrls: ['./bar-chart-money.component.less'],
})
export class BarChartMoneyComponent implements OnInit {
  /** 每个柱子颜色数组 */
  @Input() colors: string[] = [];

  // 随机echartId 避免页面出现重复id的Dom
  echartId: string = Math.random().toFixed(10);

  /** echart构造器*/
  EC: any = echarts as any;

  /** chart*/
  chart: any = null;

  constructor(private http: _HttpClient) {}

  ngOnInit() {}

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

  renderChart(): void {
    const chartOption = {
      grid: {
        containLabel: true,
        top: -10,
        bottom: 10,
        left: 10,
        right: 0,
      },
      xAxis: [
        {
          min: -0.03,
          max: 1.03,
          type: 'value',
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
        {
          min: 0,
          max: 1,
          type: 'value',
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
      ],
      yAxis: [
        {
          type: 'category',
          inverse: true, //是否是反向坐标轴
          axisLine: {
            show: false,
          },
          axisLabel: {
            margin: 0,
            inside: true,
            color: '#ffffff',
            verticalAlign: 'top',
            fontSize: 13,
            padding: [16, 0, 0, 0],
          },
          axisTick: {
            show: false,
          },
        },
        {
          type: 'category',
          inverse: true, //反向坐标轴
          axisLine: {
            show: false,
          },
          axisLabel: {
            fontSize: 14,
            fontWeight: 'bold',
            verticalAlign: 'middle',
            color: (value, index)=>{
              const data = parseInt(value);
              if (data >= 90) {
                return '#32ca6b';
              } else if (data >= 60) {
                return '#ffa800';
              } else {
                return '#f52800';
              }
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
          barWidth: 20,
          xAxisIndex: 1,
          yAxisIndex: 1,
          itemStyle: {
            borderWidth: 1,
            borderColor: '#2374bd',
            color: 'rgba(255, 255, 255, 0)',
            barBorderRadius: 10,
          },
          label: {
            show: true,
            distance: 18,
            position: 'insideRight',
            color: '#ffffff',
            // fontWeight: 'bold',
            fontSize: 14,
            verticalAlign: 'middle',
            textShadowColor: '#000',
            formatter: (params: any) => {
              return `${params.data.real}`;
            },
          },
          silent: true,
          barGap: '-87%',
          z: 200,
        },
        {
          type: 'bar',
          barWidth: 14,
          xAxisIndex: 0,
          yAxisIndex: 0,
          itemStyle: {
            barBorderRadius: 10,
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#2c74b6' },
              { offset: 0.6, color: '#2c74b6' },
              { offset: 1, color: '#65ccf5' },
            ]),
          },
          label: {
            show: true,
            position: 'insideLeft',
            color: '#ffa800',
            fontSize: 14,
            verticalAlign: 'middle',
            textShadowColor: 'transparent',
            formatter: (params: any) => {
              return `${params.data.real}`;
            },
          },
          emphasis: {
            itemStyle: {
              color: '#2378f7',
            },
          },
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
