import { EChartOption } from 'echarts/lib/echarts';

interface deptSalesTrendChart {
  /** 标题 */
  title: string;
  /** 数据 */
  data: deptSalesTrendChartData[];
}

interface deptSalesTrendChartData {
  /** 名称 */
  name: string;
  /** 值 */
  value: number;
  /** 百分比 */
  percent: number;
}

/**
 * 部门销售额占比-图表
 * @param {deptSalesTrendChart} data 数据
 * @param {EChartOption}
 */
export const deptSalesTrendChartOptions = (
  data: deptSalesTrendChart,
): EChartOption => {
  const colorList: string[] = [
    '#376bfc',
    '#22bafd',
    '#41d86d',
    '#f1ab4c',
    '#fd6562',
    '#3439b9',
    '#ab34b9',
    '#34b9b1',
  ];
  return {
    legend: {
      show: false,
    },
    series: [
      {
        name: data.title,
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: true,
        hoverOffset: 2,
        label: {
          show: true,
          formatter: data => {
            return `{name|${data.name}}{value|(${data.percent}%)} \n{value|${data.value}(万元)}`;
          },
          rich: {
            name: {
              fontWeight: 'bold',
              fontSize: 12,
              lineHeight: 20,
            },
            value: {
              fontSize: 12,
              align: 'center',
              color: '#ffffff',
            },
          },
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: true,
          normal: {
            length: 2,
          },
        },
        itemStyle: {
          normal: {
            color: params => {
              return colorList[params.dataIndex];
            },
          },
        },
        data: data.data,
      },
    ],
  };
};
