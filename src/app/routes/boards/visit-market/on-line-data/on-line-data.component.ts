import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-on-line-data',
  templateUrl: './on-line-data.component.html',
  styleUrls: ['./on-line-data.component.less'],
})
export class OnLineDataComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 数据 */
  dataList: any[] = [];
  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.getTonlineDataStatisticsg();
    setInterval(() => {
      this.getTonlineDataStatisticsg()
      //每5分钟
    }, 300000);
  }

  ngAfterViewInit(): void {
    // this.scrollContent();
    // window.addEventListener('resize', () => {
    //   this.scrollContent();
    // });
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
      }, 1000);
    }
  }

  //获取当日预警数据 
  getTonlineDataStatisticsg() {
    this._serviceLoading = true
    this._boardsService.getTonlineDataStatisticsg().subscribe(res => {
      if (res.code === 0) {
        this.dataList = res.data
        this._serviceLoading = false
      } else {
        this._serviceLoading = false
      }
    });
  }

  /**
   * @description: 重载组件
   */
  reload() {
  }

  /**
   * @description: 重载组件
   */
  resize() { }
}
