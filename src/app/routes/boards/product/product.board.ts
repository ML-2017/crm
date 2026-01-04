import {
  Component,
  HostListener,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { BoardsService } from 'app/service/boards.service';
import { TerminalStatForm } from '../boards.interface';
import { CacheService } from '@delon/cache';
import { ActivatedRoute } from '@angular/router';
import { MapChartComponent } from '../component/map-chart/map-chart.component';
import { BoardsProductSaleLineComponent } from './sale-line/sale-line.component';
import { BoardsProductSalePercentComponent } from './sale-percent/sale-percent.component';
import { BoardsProductSaleDistributionComponent } from './sale-distribution/sale-distribution.component';
import { BoardsProductSaleDepartmentComponent } from './sale-department/sale-department.component';
import { BoardsProductSaleRateComponent } from './sale-rate/sale-rate.component';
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
  selector: 'app-product-boards',
  templateUrl: './product.board.html',
  styleUrls: ['./product.board.less'],
})
export class ProductBoardComponent implements OnInit {
  /**产品id */
  id: string = '';
  /**产品名称 */
  title: string = '';
  /**部门id */
  deptId: string = '';

  //获取销售地区排行url
  rankUrl: string = '/cabin/product_sales/goods.area.sale.top5';

  areaCode: number | string = '';

  cardData: any[] = [];

  // 请求数据
  reqData = {
    goods_id: '',
    //5月11日 后台hack：goods_name必传
    goods_name: '',
    dept_id: '',
  };

  //地图数据
  mapData = {
    // 驾驶舱类型
    get_type: 5,
    goods_id: '',
    //5月11日 后台hack：goods_name必传
    goods_name:'',
    dept_id: '',
  };

  //定时器
  timer: any = null;

  // 日期标识 用来判断天改变
  flagDay: string = new Date().toLocaleDateString();

  // 销售趋势
  @ViewChild('line', { static: true })
  line: BoardsProductSaleLineComponent;
  // 指标完成情况
  @ViewChild('percent', { static: true })
  percent: BoardsProductSalePercentComponent;
  // 销售配送信息
  @ViewChild('distribution', { static: true })
  distribution: BoardsProductSaleDistributionComponent;
  // 产品销售部门分布
  @ViewChild('department', { static: true })
  department: BoardsProductSaleDepartmentComponent;
  // 排行
  @ViewChild('rate', { static: true })
  rate: BoardsProductSaleRateComponent;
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
      const { id, name } = params;
      this.mapData.goods_id = this.reqData.goods_id = this.id = id || '';
    });
    this.route.queryParams.subscribe(params => {
      const { name, dept_id } = params;
      this.title = name || '';
      this.mapData.goods_name = this.reqData.goods_name = name || '';
      //hack:后台接口/cabin/product_sales/goods.area.sale.top5 dept_id不能传
      if (dept_id) {
        this.mapData['dept_id'] = this.reqData['dept_id'] = dept_id;
      } else {
        delete this.mapData.dept_id;
        delete this.reqData.dept_id;
      }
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
    console.log('执行pageRefresh');
    this.getCardList();
    this.line.reload();
    this.percent.reload();
    this.distribution.reload();
    this.department.reload();
    this.rate.reload();
    this.map.reload();
  }

  /**
   * @description: 刷新页面大小
   */
  pageResize() {
    console.log('执行pageResize');
    this.line.resize();
    this.percent.resize();
    this.department.resize();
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
