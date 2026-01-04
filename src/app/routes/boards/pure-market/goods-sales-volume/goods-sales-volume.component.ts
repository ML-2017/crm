import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-goods-sales-volume',
  templateUrl: './goods-sales-volume.component.html',
  styleUrls: ['./goods-sales-volume.component.less'],
})
export class GoodsSalesVolumeComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 数据 */
  dataList: any[] = [
    { no: 1, title: '血塞通分散片', num: 283, amount: 3726, rate: 63 },
    { no: 2, title: '藤黄健骨片', num: 265, amount: 3726, rate: 63 },
    { no: 3, title: '依折麦布片', num: 172, amount: 3726, rate: 63 },
    { no: 4, title: '蒙脱石散', num: 283, amount: 3726, rate: 63 },
    { no: 5, title: '小儿荆杏止咳颗粒', num: 162, amount: 3726, rate: 63 },
    { no: 6, title: '金英胶囊', num: 293, amount: 3726, rate: 63 },
    { no: 7, title: '血塞通分散片', num: 283, amount: 3726, rate: 63 },
    { no: 8, title: '藤黄健骨片', num: 265, amount: 3726, rate: 63 },
    { no: 9, title: '依折麦布片', num: 172, amount: 3726, rate: 63 },
    { no: 10, title: '蒙脱石散', num: 283, amount: 3726, rate: 63 },
    { no: 11, title: '小儿荆杏止咳颗粒', num: 162, amount: 3726, rate: 63 },
    { no: 12, title: '金英胶囊', num: 293, amount: 3726, rate: 63 },
  ];

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.scrollContent();
    window.addEventListener('resize', () => {
      this.scrollContent();
    });
  }

  /** 滚动 */
  scrollContent(): void {
    clearInterval(this.timer);
    if (
      this.list.nativeElement.scrollHeight >
      this.list.nativeElement.offsetHeight - 33.5
    ) {
      this.timer = setInterval(() => {
        let first = this.dataList.shift();
        this.dataList.push(first);
      }, 3000);
    }
  }

  /**
   * @description: 重载组件
   */
  reload() {}

  /**
   * @description: 重载组件
   */
  resize() {}
}
