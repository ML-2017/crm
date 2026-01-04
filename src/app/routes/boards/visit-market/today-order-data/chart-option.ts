import { EChartOption } from 'echarts/lib/echarts';

interface deptSalesTrendChart {
  /** 标题 */
  title: string;
  /** 数据 */
  data: any;
}



/**
 * 部门销售额占比-图表
 * @param {deptSalesTrendChart} data 数据
 * @param {EChartOption}
 */
export const deptSalesTrendChartOptions = (
  data: deptSalesTrendChart,
): EChartOption => {
  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['订单数', '拜访数'],
      textStyle: {
        color: '#fff'
      }
    },
    toolbox: {
      show: true,
      orient: 'vertical',
      left: 'right',
      top: 'center',
    },
    xAxis: [
      {
        type: 'category',
        axisTick: { show: false },
        axisLabel: {
          interval: 0,
          color: '#fff',
          rotate: 35,//35度角倾斜显示
        },
        data: data.data[0]
      }
    ],
    yAxis: [
      {
        type: 'value',
        axisLabel: {
          color: '#fff'
        },
      }
    ],
    series: [
      {
        name: '订单数',
        type: 'bar',
        itemStyle: {
          color: '#4A90E2'
        },
        radius: '100%',
        data: data.data[1]
      },
      {
        name: '拜访数',
        type: 'bar',
        itemStyle: {
          color: 'green'
        },
        radius: '100%',
        data: data.data[2]
      },
    ]
  };
};
