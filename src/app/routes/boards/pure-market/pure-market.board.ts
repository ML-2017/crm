import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { format } from 'date-fns';
import { CacheService } from '@delon/cache';
import { AmountScoreComponent } from './amount-score/amount-score.component';
import { SellTendencyComponent } from './sell-tendency/sell-tendency.component';
import { SellProportionComponent } from './sell-proportion/sell-proportion.component';
import { DevExponentComponent } from '../component/dev-exponent/dev-exponent.component';
import { DevExponentChartComponent } from '../component/dev-exponent-chart/dev-exponent-chart.component';
import { TargetFinishStatusComponent } from './target-finish-status/target-finish-status.component';
import { GoodsSalesVolumeComponent } from './goods-sales-volume/goods-sales-volume.component';
import { ProvinceRankComponent } from './province-rank/province-rank.component';
import { DataSendService } from '../../../service/data-send.service';

interface Btns {
  title: string;
  key: string;
  active?: boolean;
}

@Component({
  selector: 'app-pure-market-board',
  templateUrl: './pure-market.board.html',
  styleUrls: ['./pure-market.board.less'],
})
export class PureMarketBoardComponent implements OnInit, AfterViewInit {
  //获取年季月分值金额url
  amountScoreUrl: string = '';
  //获取销售额趋势url
  sellTendencyUrl: string = '';
  //获取销售额占比url
  sellProportionUrl: string = '';
  //获取事业部指标完成情况url
  targetFinishStatusUrl: string = '';
  //产品销量情况url
  goodsSalesVolumeUrl: string = '';
  //省份排行url
  provinceRankUrl: string = '';
  /**时间 HH-mm */
  time: string;
  /**日期 YYYY-MM-DD */
  day: string;
  /**星期 */
  week: string;
  /**定时器 */
  timer: any = null;

  areaCode: number | string = '';

  cardData: any[] = [];
  time_type: number | string = '1';
  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 1,
  };

  // 年季月分值金额
  @ViewChild('amountScore', { static: true })
  amountScore: AmountScoreComponent;
  // 销售额趋势
  @ViewChild('sellTendency', { static: true })
  sellTendency: SellTendencyComponent;
  // 销售额占比
  @ViewChild('sellProportion', { static: true })
  sellProportion: SellProportionComponent;
  // 地图顶部card
  @ViewChild('devExponent', { static: true })
  devExponent: DevExponentComponent;
  // 地图
  @ViewChild('devExponentChart', { static: true })
  devExponentChart: DevExponentChartComponent;
  // 事业部指标完成情况
  @ViewChild('targetFinishStatus', { static: true })
  targetFinishStatus: TargetFinishStatusComponent;
  // 产品销量情况
  @ViewChild('goodsSalesVolume', { static: true })
  goodsSalesVolume: GoodsSalesVolumeComponent;
  // 省份排行
  @ViewChild('provinceRank', { static: true })
  provinceRank: ProvinceRankComponent;
  /** 按钮 */
  btns: Btns[] = [
    { title: '本月', key: 'month', active: true },
    { title: '本季', key: 'quarter' },
    { title: '本年', key: 'year' },
  ];

  constructor(
    private _boardsService: BoardsService,
    private _cacheService: CacheService,
    private _dataSendService: DataSendService,
  ) { }

  ngOnInit() {
    setInterval(() => {
      this.getTime();
    }, 1000);
    this._dataSendService.getData$.subscribe(res => {
      if (res.type === 'pureMarketTab') {
        this.time_type = res.data.key === 'month' ? 1 : res.data.key === 'quarter' ? 2 : 3
        this.getCardList();
      }
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this._dataSendService.dataChangeSend('pureMarketTab', {
        title: '本月',
        key: 'month',
      });
    }, 600);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * 按钮切换
   * @param {Btns} item
   */
  tabChange(item: Btns): void {
    this.btns.forEach(obj => {
      obj.active = false;
    });
    item.active = true;
    this._dataSendService.dataChangeSend('pureMarketTab', item);
  }

  /**
   * @description: 刷新页面
   */
  pageRefresh() {
    this.getCardList();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() { }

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
    const { areaCode: area_code, time_type } = this;
    this.devExponent.getCardList({ area_code, time_type });
    this.devExponentChart.getCardList();
  }
}
