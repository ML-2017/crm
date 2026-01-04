import { Component, OnInit, ViewChild } from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { TerminalStatForm } from '../boards.interface';
import { CacheService } from '@delon/cache';
import { ActivatedRoute } from '@angular/router';
import { BoardsKeyProductComponent } from '../component/boards-key-product/boards-key-product.component';
import { BoardsRankComponent } from '../component/boards-rank/boards-rank.component';
import { MapChartComponent } from '../component/map-chart/map-chart.component';
import { BoardsDeptProductSalePercentComponent } from './sale-percent/sale-percent.component';
import { BoardsDeptProductSaleDepartmentComponent } from './sale-department/sale-department.component';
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
  selector: 'app-dept-product-board',
  templateUrl: './dept-product.board.html',
  styleUrls: ['./dept-product.board.less'],
})
export class DeptProductBoardComponent implements OnInit {
  /**部门id */
  id: string = '';
  /**部门名称 */
  title: string = '';
  //重点产品请求url
  keyProducteUrl: string = '/cabin/depart_import_prod/year.on.year.sale';
  //获取销售地区排行url
  rankUrl: string = '/cabin/depart_import_prod/area.sales.top';

  areaCode: number | string = '';

  cardData: any[] = [];

  reqData = {
    dept_id: '',
  };

  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 4,
    dept_id: '',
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
  percent: BoardsDeptProductSalePercentComponent;
  // 重点产品销售地区分布
  @ViewChild('department', { static: true })
  department: BoardsDeptProductSaleDepartmentComponent;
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
    private route: ActivatedRoute,
    private _boardsService: BoardsService,
    private _cacheService: CacheService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const { id } = params;
      this.mapData.dept_id = this.reqData.dept_id = this.id = id;
    });
    this.route.queryParams.subscribe(params => {
      const { name } = params;
      this.title = name || '';
    });

    this.getCardList();

    this.timer = setInterval(() => {
      //判断日期改变 刷新页面
      if (this.flagDay != new Date().toLocaleDateString()) this.pageRefresh();
      //每5分钟
    }, 1000 * 60 * 5);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * @description: 刷新页面
   */
  pageRefresh() {
    this.getCardList();
    this.keyProductList.reload();
    this.percent.reload();
    this.department.reload();
    this.rank.reload();
    this.map.reload();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() {
    console.log('执行pageResize');
    this.percent.resize();
    this.department.resize();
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
