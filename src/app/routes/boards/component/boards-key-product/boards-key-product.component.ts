import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import {
  PageParam,
  ResponseListData,
  UnitInterface,
} from 'app/interface/basis.interface';
import { BoardsService } from 'app/service/boards.service';
import { formatNumber, formatNumber2str } from 'app/utils/utils-function';

interface IncreaseProduct {
  /**产品ID */
  goods_id: string;
  /** 产品单位*/
  cinvm_unit: string;
  /** 产品名称*/
  cinvname: string;
  /** 销售数量今年*/
  sale_quantity_new: number;
  /** 销售金额今年*/
  sale_money_new: number;
  sale_quantity_old: number;
  sale_money_old: number;
  /** 比率*/
  rate: string;
  increase: number;
}

@Component({
  selector: 'app-boards-component-boards-key-product',
  templateUrl: './boards-key-product.component.html',
  styleUrls: ['./boards-key-product.component.less'],
})
export class BoardsKeyProductComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 行高 */
  @Input() lineHeight: number = 40;
  /** 定时器刷新时间 秒 */
  @Input() intervalSecond: number = 5;
  /** 规定完成过渡效果需要多少秒 */
  @Input() transitionDuration: number = 1;

  @Input() columnsDiff: string = '指标完成比';


  /**列表 */
  list: IncreaseProduct[] = [];
  /**当前页 */
  pageNum: number = 1;
  /**每页加载数量 */
  pageSize: number = 2000;
  /**加载中 */
  loading: boolean = false;
  /**没有更多数据 */
  noMore: boolean = false;
  /**计时器 */
  timer: any = null;
  /** 滚动页码*/
  scrollNum: number = 1;
  /** 上移动行的数量*/
  scrollSize: number = 0;
  /** 上移动高度*/
  scrollHeight: number = 0;

  _serviceLoading: boolean = false;

  flagStop:boolean = false;

  animate:boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit() { }

  ngAfterViewInit(): void {
    //等待页面dom渲染完成
    this.init();
  }

  ngOnDestroy(): void {
    this.clear();
  }

  /**
   * @description: 页面初始化
   */
  init() {
    setTimeout(() => {
      this._serviceLoading = true;
    }, 0);
    this.getMoreData();
    const boxHeight = document.getElementById('scroll-box').clientHeight;
    this.scrollSize = Math.floor(boxHeight / this.lineHeight);
    this.setPageInterval();
  }

  /**
   * @description: 开启定时器
   */
  setPageInterval(): void {
    this.timer = setInterval(() => {
      //判断数据存在 且需要轮播
      if (this.list.length && this.list.length > this.scrollSize) {
        if (!this.flagStop) {
          this.animate = true;
          //判断已经滚动到最后一页 从第一页开始
          this.scrollNum++;
          //计算向上滚动的距离
          this.scrollHeight = (this.scrollNum - 1) * this.scrollSize * this.lineHeight;
          if ((this.scrollNum + 1) * this.scrollSize >= this.list.length) {
            setTimeout(() => {
              this.animate = false;
              this.list = this.list.concat(this.list.splice(0, (this.scrollNum-1) * this.scrollSize))
              this.scrollHeight = 0;
              this.scrollNum = 1;
            }, 1000);
          }
        }
      } else {
        //判断没有数据且远程也没有数据
        if (this.noMore == true && this.loading == false) {
          //清空定时器
          this.clear();
        }
      }
    }, this.intervalSecond * 1200);
  }

  /**
   * @description: 清空定时器
   */
  clear() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.pageNum = 1;
    this.loading = false;
    this.noMore = false;
    this.list = [];
    this.clear();
    this.init();
  }

  /**
   * @description: 初始化
   */
  getMoreData(): void {
    if (this.noMore || this.loading) return;
    this.loading = true;
    const { pageSize, pageNum } = this;

    this.getList(
      { pi: pageNum, ps: pageSize },
      { ...this.data },
      (res: ResponseListData) => {
        const data = res.data || [];
        this.loading = false;
        const list = data.map(item => {
          let sale_money_new = item.sale_money_new || item.sales_money_new || item.sales_money_sum || item.sale_money || 0;
          let sale_quantity_new = item.sale_quantity_new || item.iquantity_sum || item.sale_quantity || 0;
          // 大数据格式化数组
          sale_money_new = `${formatNumber2str(sale_money_new)}`;
          sale_quantity_new = formatNumber2str(sale_quantity_new);
          const cinvname = item.cinvname || item.goods_name || item.name;
          const cinvm_unit = item.cinvm_unit || item.goods_unit || item.unit;
          return { ...item, cinvname, cinvm_unit, sale_money_new, sale_quantity_new };
        });
        this.list = this.list.concat(list);
        //无限轮播 clone list
        if (this.list.length > this.scrollSize){
          this.list = this.list.concat(list);
        }
        if (data.length < pageSize || pageNum * pageSize >= res.count) {
          this.noMore = true;
        } else {
          this.pageNum++;
        }
      },
    );
  }

  /**
   * @description: 获取目标金额
   */
  getList(query: PageParam, data: object, callback: Function) {
    this._boardsService.keyProductList(this.url, query, data).subscribe(
      res => {
        this._serviceLoading = false;
        
        if (res.code === 0) {
          if (typeof callback === 'function') {
            callback(res);
          }
        } else {
          this.noMore = true;
          this.loading = false;
        }
      },
      err => {
        this.noMore = true;
        this.loading = false;
      },
    );
  }

  /**
   * @description: 暂停或启动轮播
   * @param {boolean} flag
   */
  hoverHandle(flag: boolean): void {
    this.flagStop = flag;
  }
}
