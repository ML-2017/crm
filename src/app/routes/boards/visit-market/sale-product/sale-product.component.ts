import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-sale-product',
  templateUrl: './sale-product.component.html',
  styleUrls: ['./sale-product.component.less'],
})
export class SaleProductComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 数据 */
  dataList: any[] = [];
  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }
  ngOnInit(): void {
    this.getImportantGoodsRank()
    setInterval(() => {
      this.getImportantGoodsRank()
      //每10s
    }, 10000);
  }

  ngAfterViewInit(): void { }
  /**
   * @description: 重载组件
   */
  reload() { }

  /**
   * @description: 重载组件
   */
  resize() { }

  getImportantGoodsRank() {
    this._boardsService.getImportantGoodsRank().subscribe(res => {
      if (res.code === 0) {
        let data: any = res.data
        this.dataList = data
      }
    });
  }
}
