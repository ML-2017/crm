import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { GaugeChartComponent } from '../../component/charts/gauge-chart/gauge-chart.component';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-product-sale-line',
  templateUrl: './sale-line.component.html',
  styleUrls: ['./sale-line.component.less'],
})
export class BoardsProductSaleLineComponent implements OnInit {
  //请求参数
  @Input() data: object = {};

  //type money:销售金额 score:分值
  type: 'money' | 'score' = 'money';

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('chart', { static: true }) chart: GaugeChartComponent;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit() {
    this.resetChartOption();
  }

  /**
   * @description: 页面重载
   */
  reload() {
    this.resetChartOption();
  }

  /**
   * @description: 渲染图表
   */
  resetChartOption(): void {
    this.getData(data => {
      const lastYear = data.lastYear || [];
      const thisYear = data.thisYear || [];
      const monthArr = [];
      const lastDataArr = [];
      const currentDataArr = [];

      //初始化12个月份 数组
      for (let i = 1; i <= 12; i++) {
        monthArr.push(i);
        lastDataArr.push(0);
        currentDataArr.push(0);
      }

      //判断是否 过万
      const isTenThousand = thisYear.some(item => Number(item.total) > 10000);

      lastYear.map(item => {
        const month = item.month.split('-')[1];
        if (month) {
          //数组下标
          const key = Number(month) - 1;
          lastDataArr[key] = isTenThousand ? Number((Number(item.total) / 10000).toFixed(2)) : Number(item.total);
        }
      });
      thisYear.map(item => {
        const month = item.month.split('-')[1];
        if (month) {
          //数组下标
          const key = Number(month) - 1;
          currentDataArr[key] = isTenThousand ? Number((Number(item.total) / 10000).toFixed(2)) : Number(item.total);
        }
      });

      const flagWan = isTenThousand ? '万' : '';
      const unit = this.type == 'money' ? `${flagWan}元` : `${flagWan}分`;

      this.chart.setEchartOption({
        yAxis: {
          name: `单位/${unit}`,
        },
        xAxis: {
          data: monthArr,
        },
        series: [
          {
            data: currentDataArr.map(item => ({ unit, value: item })),
          },
          {
            data: lastDataArr.map(item => ({ unit, value: item })),
          },
        ],
      });
    });
  }

  /**
   * @description: 获取目标金额
   */
  getData(callback: Function) {
    this._serviceLoading = true;

    this._boardsService.saleTrend({ ...this.data, type: this.type }).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * @description: 切换类型
   */
  changeType(type: 'money' | 'score') {
    this.type = type;
    this.resetChartOption();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.chart.resize();
  }
}
