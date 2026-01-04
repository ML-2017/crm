import { Component, OnInit, ViewChild } from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { TerminalStatForm } from '../boards.interface';
import { CacheService } from '@delon/cache';
import { BoardsKeyProductComponent } from '../component/boards-key-product/boards-key-product.component';
import { BoardsRankComponent } from '../component/boards-rank/boards-rank.component';
import { MapChartComponent } from '../component/map-chart/map-chart.component';
import { BoardsWeightProductSaleDepartmentComponent } from './sale-department/sale-department.component';
import { BoardsWeightProductSalePercentComponent } from './sale-percent/sale-percent.component';
import { MapCardComponent } from '../component/map-card/map-card.component';

interface UnitInterface {
  /**最小值 */
  min: number;
  /**单位 */
  unit: string;
  /**单位中文 */
  unitI18n: string;
}

@Component({
  selector: 'app-weight-product-board',
  templateUrl: './weight-product.board.html',
  styleUrls: ['./weight-product.board.less'],
})
export class WeightProductBoardComponent implements OnInit {
  //重点产品请求url
  keyProducteUrl: string = '/cabin/product/good.score.rate';
  //获取销售地区排行url
  rankUrl: string = '/cabin/product/regions.sales.top';

  areaCode: number | string = '';

  cardData: any[] = [];

  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 2,
  };

  //定时器
  timer: any = null;

  // 日期标识 用来判断天改变
  flagDay: string = new Date().toLocaleDateString();

  // 重点产品列表
  @ViewChild('keyProductList', { static: true })
  keyProductList: BoardsKeyProductComponent;
  // 重点产品销量占比
  @ViewChild('percent', { static: true })
  percent: BoardsWeightProductSalePercentComponent;
  // 重点产品销售部门分布
  @ViewChild('department', { static: true })
  department: BoardsWeightProductSaleDepartmentComponent;
  // 排行
  @ViewChild('rank', { static: true })
  rank: BoardsRankComponent;
  // 地图顶部card
  @ViewChild('mapCard', { static: true })
  mapCard: MapCardComponent;
  // 地图
  @ViewChild('map', { static: true })
  map: MapChartComponent;

  constructor(
    private _boardsService: BoardsService,
    private _cacheService: CacheService,
  ) {}

  ngOnInit(): void {
    this.getCardList();

    this.timer = setInterval(() => {
      //判断日期改变 刷新页面
      if (this.flagDay != new Date().toLocaleDateString()) this.pageRefresh();
      //每5分钟
    }, 1000 * 60 * 5);
  }

  /**
   * @description: 刷新页面
   */
  pageRefresh() {
    console.log('执行pageRefresh');
    this.getCardList();
    this.keyProductList.reload();
    this.department.reload();
    this.percent.reload();
    this.rank.reload();
    this.map.reload();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() {
    console.log('执行pageResize');
    this.department.resize();
    this.percent.resize();
    this.rank.resize();
    this.map.resize();
  }

  /**
   * @description: 获取地图地区数据
   * @param {Object} data {areaCode}行政编码
   */
  getMapAreaData(data: { areaCode: number | string }): void {
    let { areaCode } = data;
    this.areaCode = areaCode;
    this.getCardList();
  }


  /**
   * @description: 获取地图上方面板
   */
  getCardList(): void {
    const { areaCode: area_code, mapData } = this;
    this.mapCard.getCardList({ area_code, mapData });
  }
}
