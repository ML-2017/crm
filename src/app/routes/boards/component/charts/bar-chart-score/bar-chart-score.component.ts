import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-bar-chart-score',
  templateUrl: './bar-chart-score.component.html',
  styleUrls: ['./bar-chart-score.component.less'],
})
export class BarChartScoreComponent implements OnInit {
  /** 每个柱子颜色数组 */
  @Input() colors: string[] = [];

  // 随机echartId 避免页面出现重复id的Dom
  echartId: string = Math.random().toFixed(10);

  /** echart构造器*/
  EC: any = echarts as any;

  /** chart*/
  chart: any = null;

  constructor(private http: _HttpClient) { }

  ngOnInit() { }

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
        containLabel: true,
        top: 0,
        bottom: 0,
        left: 10,
        right: 20,
      },
      xAxis: {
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
          inverse: true, //反向坐标轴
          // data: [
          //   '医院事业部门',
          //   '第三终端',
          //   '大产品KA',
          //   '包干制',
          //   '总部事业部',
          //   '金贝贝',
          //   '总部事业部',
          // ],
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: '#ffffff',
            fontSize: 14,
            // align: 'center',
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
            color: (value,index)=>{
              const data = parseInt(value);
              if (this.colors && this.colors.length) {
                if (data >= 90) {
                  return this.colors[0] || '#32ca6b';
                } else if (data >= 60) {
                  return this.colors[1] || '#32ca6b';
                } else {
                  return this.colors[2] || '#32ca6b';
                }
              } else {
                return '#32ca6b'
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
          barWidth: 10,
          label: {
            show: false,
            distance: 5,
            position: 'insideLeft',
            color: '#ffa800',
            fontSize: 12,
            verticalAlign: 'middle',
            textShadowColor: '#000',
            formatter: (params: any) => {
              return `${params.data.real}`;
            },
          },
          itemStyle: {
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: '#2378f7' },
              { offset: 0.7, color: '#2378f7' },
              { offset: 1, color: '#83bff6' },
            ]),
          },
          showBackground: true,
          backgroundStyle: {
            color: 'rgba(255, 255, 255, 0.2)',
          },
          barGap: '-100%',
        },
        {
          type: 'bar',
          barWidth: 10,
          label: {
            show: false,
            distance: 5,
            position: 'insideRight',
            color: '#ffffff',
            fontSize: 12,
            verticalAlign: 'middle',
            textShadowColor: '#000',
            formatter: (params: any) => {
              return `${params.data.real}`;
            },
          },
          //默认隐藏
          itemStyle: {
            color: 'rgba(0,0,0,0)',
          },
          z: 200,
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
