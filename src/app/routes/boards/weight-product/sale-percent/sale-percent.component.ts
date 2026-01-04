import { Component, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { formatNumber } from 'app/utils/utils-function';
import { BoardsService } from '../../../../service/boards.service';
import { PieChartAnimatComponent } from '../../component/charts/pie-chart-animat/pie-chart-animat.component';

@Component({
  selector: 'app-boards-weight-product-sale-percent',
  templateUrl: './sale-percent.component.html',
  styleUrls: ['./sale-percent.component.less'],
})
export class BoardsWeightProductSalePercentComponent implements OnInit {
  // 占比
  rate: string = '';
  // 公司销售额
  saleMoneyCompany: number = 0;
  // 重点产品销售额
  saleMoneyProducts: number = 0;
  // 公司销售额单位
  saleCompanyUnit: string = '';
  // 重点产品销售额单位
  saleProductUnit: string = '';

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('pieChart', { static: true }) chart: PieChartAnimatComponent;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit() {
    this.init();
  }

  /**
   * @description: 初始化
   */
  init() {
    this.getRate(data => {
      this.rate = data.rate;
      // 大数据格式化数组
      const {
        value: saleMoneyCompany,
        unitI18n: saleCompanyUnit,
      } = formatNumber(data.sale_money_company);
      const {
        value: saleMoneyProducts,
        unitI18n: saleProductUnit,
      } = formatNumber(data.sale_money_products);
      this.saleMoneyCompany = saleMoneyCompany;
      this.saleCompanyUnit = saleCompanyUnit;
      this.saleMoneyProducts = saleMoneyProducts;
      this.saleProductUnit = saleProductUnit;
      let rate = parseFloat(data.rate);
      rate = rate > 100 ? 100 : rate;

      this.chart.setEchartOption({
        series: [
          {
            radius: ['70%', '90%'],
            data: [
              {
                value: rate,
                itemStyle: {
                  color: this.getPieLevelColor(rate),
                },
              },
              {
                value: 100 - rate,
                itemStyle: {
                  color: 'rgba(49,171,227,0.3)',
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

    this._boardsService.getProductRate().subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.init();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.chart.resize();
  }
}
