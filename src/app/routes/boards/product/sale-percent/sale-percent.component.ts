import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { UnitInterface } from 'app/interface/basis.interface';
import { formatNumber } from 'app/utils/utils-function';
import { BoardsService } from '../../../../service/boards.service';
import { PieChartAnimatComponent } from '../../component/charts/pie-chart-animat/pie-chart-animat.component';

@Component({
  selector: 'app-boards-product-sale-percent',
  templateUrl: './sale-percent.component.html',
  styleUrls: ['./sale-percent.component.less'],
})
export class BoardsProductSalePercentComponent implements OnInit {
  //请求参数
  @Input() data: object = {};
  // 占比
  rate: string = '-';
  // 指标金额
  saleMoneyTotal: number = 0;
  // 指标金额单位
  saleTotalUnit: string = '';
  // 销售额;
  saleMoneyTarget: number = 0;
  // 销售额单位
  saleMoneyTargetUnit: string = '';

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('pieChart', { static: true }) pieChart: PieChartAnimatComponent;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit() {
    this.init();
  }

  /**
   * @description: 初始化
   */
  init() {
    this.getRate(data => {
      this.rate = data.complete_rate;

      // 销售金额;
      const { value: saleMoneyTotal, unitI18n: saleTotalUnit } = formatNumber(
        data.sales_volume_total,
      );
      // 指标金额;
      const {
        value: saleMoneyTarget,
        unitI18n: saleMoneyTargetUnit,
      } = formatNumber(data.sales_volume_target_total);
      this.saleMoneyTotal = saleMoneyTotal;
      this.saleTotalUnit = saleTotalUnit;
      this.saleMoneyTarget = saleMoneyTarget;
      this.saleMoneyTargetUnit = saleMoneyTargetUnit;
      let rate = parseFloat(data.complete_rate);
      rate = rate > 100 ? 100 : rate;
      // const colors = ['rgba(0,0,0,0)', this.getPieLevelColor(100)];

      this.pieChart.setEchartOption({
        series: [
          {
            data: [
              {
                value: 50,
                itemStyle: {
                  borderRadius: 40,
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 1,
                    y2: 0,
                    colorStops: [
                      { offset: 0, color: 'rgba(0,216,255,0.8)' },
                      { offset: 1, color: 'rgba(0,0,0,0)' },
                    ],
                  },
                },
              },
              {
                value: 2,
                itemStyle: {
                  color: 'rgba(0,0,0,0)',
                },
              },
              {
                value: 50,
                itemStyle: {
                  borderRadius: 40,
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 1,
                    y2: 0,
                    colorStops: [
                      { offset: 0, color: 'rgba(0,0,0,0)' },
                      { offset: 1, color: 'rgba(0,216,255,0.8)' },
                    ],
                  },
                },
              },
              {
                value: 2,
                itemStyle: {
                  color: 'rgba(0,0,0,0)',
                },
              },
            ],
          },
        ],
      });
    });
  }

  /**
   * @description: 根据数据大小获取环颜色
   */
  getPieLevelColor(value: number): string {
    if (value < 60) {
      return '#fe106e';
    } else if (value < 80) {
      return '#ffb400';
    } else {
      return '#32ca6b';
    }
  }

  /**
   * @description: 获取目标金额
   */
  getRate(callback: Function) {
    this._serviceLoading = true;

    this._boardsService.saleTargetCompletion(this.data).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * @description: 页面重载
   */
  reload() {
    this.init();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.pieChart.resize();
  }
}
