import { Component, OnInit, ViewChild } from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { DeptBoardsService } from './dept.board.service';
import { format } from 'date-fns';
import { CacheService } from '@delon/cache';
import { TerminalStatForm } from '../boards.interface';
import { ActivatedRoute } from '@angular/router';
import { BoardsKeyProductComponent } from '../component/boards-key-product/boards-key-product.component';
import { BoardsDeptMoneyComponent } from './money/money.component';
import { BoardsDeptScoreComponent } from './score/score.component';
import { BoardsRankComponent } from '../component/boards-rank/boards-rank.component';
import { MapChartComponent } from '../component/map-chart/map-chart.component';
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
  selector: 'app-dept-board',
  templateUrl: './dept.board.html',
  styleUrls: ['./dept.board.less'],
})
export class DeptBoardComponent implements OnInit {
  /**部门id */
  id: string = '';
  /**部门名称 */
  title: string = '';

  //目标金额请求url
  targetAchieveUrl: string = '/cabin/core/target.achieve';
  //重点产品请求url
  keyProducteUrl: string = '/cabin/depart_import_prod/year.on.year.sale';
  //获取销售地区排行url
  rankUrl: string = '/cabin/depart/member.sales.top';

  reqData = {
    dept_id: '',
  };

  areaCode: number | string = '';

  cardData: any[] = [];

  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 3,
    /**部门id */
    dept_id: '',
  };

  //定时器
  timer: any = null;

  // 日期标识 用来判断天改变
  flagDay: string = new Date().toLocaleDateString();

  // 重点产品列表
  @ViewChild('keyProductList', { static: true })
  keyProductList: BoardsKeyProductComponent;
  // 目标金额完成情况
  @ViewChild('money', { static: true })
  money: BoardsDeptMoneyComponent;
  // 指标分数完成情况
  @ViewChild('score', { static: true })
  score: BoardsDeptScoreComponent;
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
    private _deptBoardsService: DeptBoardsService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const { id } = params;
      this.mapData.dept_id = this.reqData.dept_id = this.id = id;
      this._deptBoardsService.setDeptId(id);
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

  /**
   * @description: 刷新页面
   */
  pageRefresh() {
    this.getCardList();
    this.keyProductList.reload();
    this.money.reload();
    this.score.reload();
    this.rank.reload();
    this.map.reload();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() {
    this.money.resize();
    this.score.resize();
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
