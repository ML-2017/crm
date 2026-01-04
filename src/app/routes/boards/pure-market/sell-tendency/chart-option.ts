import { EChartOption } from 'echarts/lib/echarts';

interface TrendChart {
  year: string;
  data: Array<{
    /** 月份 */
    month: string;
    /** 值 */
    total: number;
  }>;
}

/**
 * 销售额趋势-图表
 * @param {1|2} type 类型 1销售额图表 2分值图表
 * @param {TrendChart[]} currentYear 本年度
 * @param {TrendChart[]} prevYear 上年度
 * @param {EChartOption}
 */
export const salesTrendAmountChartOptions = (
  type: 1 | 2,
  currentYear?: TrendChart,
  prevYear?: TrendChart,
): EChartOption => {
  return {
    tooltip: {
      trigger: 'axis',
      formatter: data => {
        return `
        月份：${data[0].axisValue}月<br />
        ${type == 1 ? '销售额(万元)' : '分值(万分)'}：${data[0].value}
        `;
      },
    },
    legend: {
      textStyle: {
        color: '#b8d3f1',
      },
    },
    grid: { left: 0, top: 30, bottom: 10, right: 10, containLabel: true },
    xAxis: {
      type: 'category',
      axisLabel: {
        color: '#fff',
        interval: 0,
        formatter: data => {
          return `${data}月`;
        },
      },
      nameTextStyle: {
        color: '#fff',
        fontSize: 12,
      },
      boundaryGap: true,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: { show: true, lineStyle: { color: '#091c2b', opacity: 0.6 } },
      data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    },
    yAxis: [
      {
        type: 'value',
        axisTick: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        axisLabel: {
          color: '#fff',
        },
        splitLine: {
          show: true,
          lineStyle: { color: '#091c2b', opacity: 0.6 },
        },
      },
    ],
    series: [
      {
        name: currentYear.year,
        type: 'line',
        symbol: 'none',
        data: currentYear.data.map(m => m.total),
        symbolSize: 8,
        lineStyle: {
          width: 2,
          color: '#3365ec',
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: '#3365ec',
            },
            {
              offset: 0.55,
              color: 'rgba(51,101,236,0.51)',
            },
            {
              offset: 0.9,
              color: 'rgba(0,0,0,0)',
            },
          ]),
        },
        itemStyle: {
          normal: {
            color: '#3365ec',
            borderColor: '#3365ec',
          },
        },
      },
      {
        name: prevYear.year,
        type: 'line',
        data: prevYear.data.map(m => m.total),
        symbolSize: 8,
        symbol: 'none',
        lineStyle: {
          width: 2,
          color: '#fd6562',
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: '#fd6562',
            },
            {
              offset: 0.55,
              color: 'rgba(253,101,98,0.51)',
            },
            {
              offset: 0.9,
              color: 'rgba(0,0,0,0)',
            },
          ]),
        },
        itemStyle: {
          normal: {
            color: '#fd6562',
            borderColor: '#fd6562',
          },
        },
      },
    ],
  };
};
