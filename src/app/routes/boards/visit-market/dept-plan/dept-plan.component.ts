import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-dept-plan',
  templateUrl: './dept-plan.component.html',
  styleUrls: ['./dept-plan.component.less'],
})
export class DeptPlanComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 数据 */
  dataList: any = [1, 2, 3, 4, 5, 6, 7];

  rankList: any[] = [];
  /**5分钟定时器 */
  timerFive: any = null;
  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.getDeptPlanCompleteRate()
    this.timerFive = setInterval(() => {
      this.getDeptPlanCompleteRate()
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

  /**
   * @description: 重载组件
   */
  reload() {
  }

  /**
   * @description: 重载组件
   */
  resize() { }

  getDeptPlanCompleteRate() {
    this._serviceLoading = true
    this._boardsService.getDeptPlanCompleteRate().subscribe(res => {
      if (res.code === 0) {
        let data: any = res.data
        this.dataList = data
        this._serviceLoading = false
      } else {
        this._serviceLoading = false
      }
    });
  }
}
