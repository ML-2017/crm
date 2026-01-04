import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-gauge-chart',
  templateUrl: './gauge-chart.component.html',
})
export class GaugeChartComponent implements OnInit {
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
    this.chart.dispose();
  }

  renderChart(): void {
    const chartOption = {
      grid: {
        containLabel: false,
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      series: [
        {
          type: 'pie',
          startAngle: 270, // 环图起始位置：正下发
          radius: ['72%', '90%'], // 圆环内径外径
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },

          hoverAnimation: false,
          data: [
            {
              value: 100,
              itemStyle: {
                color: 'rgba(0,0,0,0)',
              },
            },
          ],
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
