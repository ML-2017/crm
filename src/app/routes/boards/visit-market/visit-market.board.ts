import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { format } from 'date-fns';
import { CacheService } from '@delon/cache';
import { TodayVisitComponent } from './today-visit/today-visit.component';
import { OnLineDataComponent } from './on-line-data/on-line-data.component';
import { CurrentDataComponent } from './current-data/current-data.component';
import { DeptPlanComponent } from './dept-plan/dept-plan.component';
import { SaleDataComponent } from './sale-data/sale-data.component';
import { SaleProductComponent } from './sale-product/sale-product.component';
import { TodayOrderDataComponent } from './today-order-data/today-order-data.component';
import { DataSendService } from '../../../service/data-send.service';
import { ProvinceRankMapComponent } from '../component/province-rank-map/province-rank-map.component';
interface Btns {
  title: string;
  key: string;
  active?: boolean;
}

@Component({
  selector: 'app-visit-market-board',
  templateUrl: './visit-market.board.html',
  styleUrls: ['./visit-market.board.less'],
})
export class VisitMarketBoardComponent implements OnInit, AfterViewInit {
  //部门计划达成率
  deptPlanUrl: string = '';
  //销售数据
  saleDataUrl: string = '';
  //重点产品Top5
  saleProductUrl: string = '';
  //今日订单拜访数据
  todayOrderDataUrl: string = '';
  /**时间 HH-mm */
  time: string;
  //10分钟刷新定时器
  timeTen: any = null;
  /**日期 YYYY-MM-DD */
  day: string;
  /**星期 */
  week: string;

  areaCode: number | string = '';

  cardData: any[] = [];
  time_type: number | string = '1';
  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 1,
    // mapWH: {}
  };
  // 今日预警
  @ViewChild(' todayVisit', { static: true })
  todayVisit: TodayVisitComponent;
  // 上线数据
  @ViewChild(' onLineData', { static: true })
  onLineData: OnLineDataComponent;
  //今日数据
  @ViewChild(' currentData', { static: true })
  currentData: CurrentDataComponent;
  //部门计划达成率
  @ViewChild(' deptPlan', { static: true })
  deptPlan: DeptPlanComponent;
  //销售数据
  @ViewChild(' saleData', { static: true })
  saleData: SaleDataComponent;
  //重点产品Top5
  @ViewChild(' saleProduct', { static: true })
  saleProduct: SaleProductComponent;
  //今日订单/拜访数据
  @ViewChild(' todayOrderData', { static: true })
  todayOrderData: TodayOrderDataComponent;
  // 地图
  @ViewChild('map', { static: true })
  map: ProvinceRankMapComponent;
  constructor(
    private _boardsService: BoardsService,
    private _cacheService: CacheService,
    private _dataSendService: DataSendService,
  ) { }

  ngOnInit() {
    setInterval(() => {
      this.getTime();
    }, 1000);
    this.timeTen = setInterval(() => {
      this.pageRefreshTen()
      //每10分钟
    }, 600000);
    // this.mapData.mapWH = {
    //   mapW: document.getElementById('mapDiv').clientWidth,
    //   mapH: document.getElementById('mapDiv').clientHeight
    // }
  }

  ngAfterViewInit(): void {
  }

  ngOnDestroy(): void {
    if (this.timeTen) {
      clearInterval(this.timeTen);
      this.timeTen = null;
    }
  }

  /**
   * @description: 5分钟刷新页面
   */
  pageRefreshTen() {
    this.map.reload();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() {
    this.map.resize();
    // this.mapData.mapWH = {
    //   mapW: document.getElementById('mapDiv').clientWidth,
    //   mapH: document.getElementById('mapDiv').clientHeight
    // }
  }

  /**
   * 获取当前时间
   */
  getTime() {
    this.time = format(new Date(), 'HH:mm:ss');
    this.day = format(new Date(), 'YYYY/MM/DD');
    this.week = this.weekDay();
  }

  /**
   * 星期格式化
   * @returns {string}
   */
  weekDay(): string {
    let week_cn = [
      '星期一',
      '星期二',
      '星期三',
      '星期四',
      '星期五',
      '星期六',
      '星期天',
    ];
    return week_cn[new Date().getDay() - 1];
  }
}
