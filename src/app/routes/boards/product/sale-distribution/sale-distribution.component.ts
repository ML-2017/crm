import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { LineChartComponent } from '../../component/charts/line-chart/line-chart.component';
import { BoardsService } from '../../../../service/boards.service';
import { formatNumber2str } from 'app/utils/utils-function';

interface DistributionInfo {
  // 销售经理数
  salesManagerNum: string;
  // 业务员数
  salesmanNum: string;
  // 配送公司数
  distributionNum: string;
  // 终端数
  terminalNum: string;
}
@Component({
  selector: 'app-boards-product-sale-distribution',
  templateUrl: './sale-distribution.component.html',
  styleUrls: ['./sale-distribution.component.less'],
})
export class BoardsProductSaleDistributionComponent implements OnInit {
  //请求参数
  @Input() data: object = {};

  infoData: DistributionInfo = {
    salesManagerNum: '0',
    salesmanNum: '0',
    distributionNum: '0',
    terminalNum: '0',
  };

  constructor(private _boardsService: BoardsService) { }

  ngOnInit() {
    this.init();
  }

  /**
   * @description: 渲染图表
   */
  init(): void {
    this.getDistributionInfo((data: DistributionInfo) => {
      this.infoData['salesManagerNum'] = formatNumber2str(Number(data.salesManagerNum));
      this.infoData['salesmanNum'] = formatNumber2str(Number(data.salesmanNum));
      this.infoData['distributionNum'] = formatNumber2str(Number(data.distributionNum));
      this.infoData['terminalNum'] = formatNumber2str(Number(data.terminalNum));
    });
  }

  /**
   * @description: 获取目标金额
   */
  getDistributionInfo(callback: Function) {
    this._boardsService.saleDistributionInfo(this.data).subscribe(res => {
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
}
