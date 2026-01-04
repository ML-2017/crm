import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { UnitInterface } from 'app/interface/basis.interface';
import { formatNumber } from 'app/utils/utils-function';
import { BoardsService } from '../../../../service/boards.service';
import { PieChartAnimatComponent } from '../../component/charts/pie-chart-animat/pie-chart-animat.component';

@Component({
  selector: 'app-boards-dept-product-sale-percent',
  templateUrl: './sale-percent.component.html',
  styleUrls: ['./sale-percent.component.less'],
})
export class BoardsDeptProductSalePercentComponent implements OnInit {
  //请求参数
  @Input() data: object = {};

  // 占比
  rate: string = '';
  // 公司销售额;
  saleMoneyCompany: number = 0;
  // 重点产品销售额;
  saleMoneyProducts: number = 0;
  saleCompanyUnit: string = '';
  saleProductUnit: string = '';

  _serviceLoading: boolean = false;

  // 图表
  @ViewChild('pieChart', { static: true }) pieChart: PieChartAnimatComponent;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit() {
    this.init();
  }

  //页面初始化
  init() {
    this.getRate(data => {
      this.rate = data.rate;
      //部门产品销售总额
      const {
        value: saleMoneyCompany,
        unitI18n: saleCompanyUnit,
      } = formatNumber(data.depart_prod_sales);
      // 部门重点产品销售总额
      const {
        value: saleMoneyProducts,
        unitI18n: saleProductUnit,
      } = formatNumber(data.depart_import_prod_sales);
      this.saleMoneyCompany = saleMoneyCompany;
      this.saleCompanyUnit = saleCompanyUnit;
      this.saleMoneyProducts = saleMoneyProducts;
      this.saleProductUnit = saleProductUnit;
      let rate = parseFloat(data.rate);
      rate = rate > 100 ? 100 : rate;

      this.pieChart.setEchartOption({
        series: [
          {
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
   * @description: 获取重点产品销量占比
   */
  getRate(callback: Function) {
    this._serviceLoading = true;

    this._boardsService.departProductRate(this.data).subscribe(res => {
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
    this.pieChart.resize();
  }
}
