import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';

@Component({
  selector: 'app-boards-component-current-data',
  templateUrl: './current-data.component.html',
  styleUrls: ['./current-data.component.less'],
})
export class CurrentDataComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 数据 */
  dataList = [];
  /** 数据 */
  dataList2 = [];
  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.getTodayVisitCompleteRate();
    setInterval(() => {
      this.getTodayVisitCompleteRate()
      //每5分钟
    }, 300000);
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

  //获取顶部中间三个比率
  getTodayVisitCompleteRate() {
    this._serviceLoading = true
    this._boardsService.getTodayVisitCompleteRate().subscribe(res => {
      if (res.code === 0) {
        let data: any = res.data
        this._serviceLoading = false
        this.dataList = [
          { no: 1, title: '当日拜访完成率', num1: data.today_completed_rate, num2: data.compare_yesterday_rate, contrast: data.compare_yesterday_rate >= 0 ? 'up' : 'down' },
          { no: 2, title: '当日人均拜访次数（总次数）', num1: data.avg_visit_times, num2: data.compare_yesterday_avg_visit_times, num3: data.today_have_visited_count, contrast: data.compare_yesterday_avg_visit_times >= 0 ? 'up' : 'down' },
          { no: 3, title: '当日拜访参与率', num1: data.today_participation_rate, num2: data.compare_yesterday_participation_rate, contrast: data.compare_yesterday_participation_rate >= 0 ? 'up' : 'down' },
        ];
        this.dataList2 = [
          { no: 1, title: '当月会议指标完成率', num1: data.conference_end_rate, },
          { no: 2, title: '当月终端开发指标完成率', num1: data.terminal_end_rate, },
          { no: 3, title: '当月上量指标完成率', num1: data.batch_sale_record_complete_rate, },
        ];
      } else {
        this._serviceLoading = false
      }
    });
  }

  //取绝对值
  getAbs(num) {
    return Math.abs(num)
  }

}
