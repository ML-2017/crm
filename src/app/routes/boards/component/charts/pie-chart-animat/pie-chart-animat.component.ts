import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-pie-chart-animat',
  templateUrl: './pie-chart-animat.component.html',
})
export class PieChartAnimatComponent implements OnInit {
  /** 每个柱子颜色数组 */
  @Input() colors: string[] = [];

  /** 每个柱子颜色数组 */
  @Input() fontSize: number = 20;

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
      series: [
        {
          type: 'pie',
          grid: {
            containLabel: false,
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          },
          radius: ['72%', '86%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center',
            color: '#fff',
            fontSize: this.fontSize,
            verticalAlign: 'middle',
            formatter: (params: { dataIndex: number; percent: any }) => {
              return params.dataIndex == 0
                ? Math.floor(params.percent) + '%'
                : '';
            },
          },
          hoverAnimation: false,
          itemStyle: {
            borderRadius: 10,
            borderWidth: 2,
          },
          labelLine: {
            show: false,
          },
          data: [0, 100],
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
