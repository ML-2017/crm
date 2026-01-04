import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';
import { formatNumber, formatNumber2str } from 'app/utils/utils-function';

@Component({
  selector: 'app-boards-component-sale-data',
  templateUrl: './sale-data.component.html',
  styleUrls: ['./sale-data.component.less'],
})
export class SaleDataComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  // 销售总额数组
  saleNumArr = [];
  // 订单总量数组
  orderNumArr = [];
  /** 数据 */
  dataList: any[] = [];
  //销售额单位
  saleUnit = ['千万', '百万', '十万', '万', '千', '百', '十', '个'];
  //订单量单位
  orderUnit = ['十万', '万', '千', '百', '十', '个'];
  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.getSaleDataStatistics()
    setInterval(() => {
      this.getSaleDataStatistics()
      //每10s
    }, 10000);
  }


  ngAfterViewInit(): void { }

  /**
   * @description: 重载组件
   */
  reload() {
  }

  /**
   * @description: 重载组件
   */
  resize() { }

  getSaleDataStatistics() {
    this._serviceLoading = true
    this._boardsService.getSaleDataStatistics().subscribe(res => {
      if (res.code === 0) {
        let data: any = res.data
        this.dataList = data.province_rank
        //实际指数
        this.saleNumArr = this.number2Arr(data.sale_total_amount, 8);
        //目标指数
        this.orderNumArr = this.number2Arr(data.order_total, 6);
        this._serviceLoading = false
      } else {
        this._serviceLoading = false
      }
    });
  }
  /**
 * @description: 数字转数组
 * @param {String|Number} num 数值
 * @param {Number} minLen 数组长度
 */
  number2Arr(num: string | number, minLen: number) {
    if (typeof num != 'number') {
      num = Number(num);
    }
    const str = num.toString();
    const len = str.length < minLen ? minLen : str.length;
    let arr = [];
    for (let i = 0; i < len; i++) {
      const item = str[str.length - 1 - i] || 0;
      item == '.' ? arr.unshift('dot') : arr.unshift(item)
    }
    return arr;
  }
}
