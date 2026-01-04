import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-today-visit',
  templateUrl: './today-visit.component.html',
  styleUrls: ['./today-visit.component.less'],
})
export class TodayVisitComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 定时器 */
  timerMs: any = null;
  /** 数据 */
  dataList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.getTodayVisitWarning()
    // setInterval(() => {
    //   this.getTodayVisitWarning()
    //   //每3分钟
    // }, 180000);
  }

  //获取当日预警数据 
  getTodayVisitWarning() {
    this._serviceLoading = true
    clearInterval(this.timerMs);
    this._boardsService.getTodayVisitWarning().subscribe(res => {
      if (res.code === 0) {
        this.dataList = res.data
        this._serviceLoading = false
        this.scrollContent();
      } else {
        this._serviceLoading = false
      }
    });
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
    this.timer = setInterval(() => {
      var tail = this.dataList.splice(-8);
      this.dataList.unshift(...tail);
    }, 5000);
    let msNumber = Math.ceil(this.dataList.length / 8) * 5 * 1000
    msNumber < 20000 ? 20000 : msNumber
    this.timerMs = setInterval(() => {
      this.getTodayVisitWarning()
    }, msNumber);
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
