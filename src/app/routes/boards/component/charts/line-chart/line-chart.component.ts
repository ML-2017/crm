import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import * as echarts from 'echarts';

@Component({
  selector: 'mai-line-chart',
  templateUrl: './line-chart.component.html',
})
export class LineChartComponent implements OnInit {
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
        containLabel: true,
        top: 25,
        bottom: 0,
        left: 30,
        right: 20,
      },
      color: this.colors,
      tooltip: {
        trigger: 'axis',
        itemHeight: 10,
        padding: 12,
        axisPointer: {
          label: {
            formatter: '{value}月',
          },
        },
        formatter: (params) =>{
          let html = '';
          if (params && params.length){
            html += params[0].axisValueLabel + '<br>';
            for (let i = 0; i < params.length; i++) {
              const element = params[i];
              html += `${element.marker}${element.seriesName}：${element.value} ${element.data.unit}` + '<br>';
            }
          }
          return html;
        },
      },
      legend: {
        data: ['今年', '去年'],
        textStyle: {
          color: '#fff',
        },
      },
      xAxis: {
        type: 'category',
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#fff',
        },
        boundaryGap: false,
      },
      yAxis: {
        name: '',
        // nameLocation: 'end',
        nameGap: 8,
        nameTextStyle: {
          align: 'right',
          color: '#fff',
        },
        type: 'value',
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#fff',
        },
      },
      series: [
        {
          name: '今年',
          type: 'line',
          symbol: 'none',
          smooth: true,
        },
        {
          name: '去年',
          type: 'line',
          symbol: 'none',
          smooth: true,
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
