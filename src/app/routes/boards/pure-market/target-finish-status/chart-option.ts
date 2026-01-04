import { EChartOption } from 'echarts/lib/echarts';

/**
 * 事业部指标完成情况-图表
 * @param {number} percent 完成率
 * @param {EChartOption}
 */
export const deptTargetFinishChartOptions = (percent: number): EChartOption => {
  percent = Number(percent.toFixed(2)) * 100;
  return {
    series: [
      {
        type: 'gauge',
        radius: '100%',
        center: ['50%', '56%'],
        startAngle: 230,
        endAngle: -50,
        pointer: {
          show: false,
        },
        detail: {
          formatter: value => `${value}%`,
          fontSize: 14,
          color: '#fff',
          offsetCenter: ['0%', '0%'],
          fontFamily: 'futuraBig',
        },
        data: [percent],
        axisLine: {
          show: true,
          lineStyle: {
            color: [
              [
                percent / 100,
                new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                  {
                    offset: 0,
                    color: '#3671fb', // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: '#27affd', // 100% 处的颜色
                  },
                ]),
              ],
              [1, '#111e48'],
            ],
            width: 7,
            opacity: 1,
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
      },
    ],
  };
};
