import { Component, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { format } from 'date-fns';

@Component({
  selector: 'mai-time-box',
  templateUrl: './time-box.component.html',
  styleUrls: ['./time-box.component.less'],
})
export class TimeBoxComponent implements OnInit {
  /**时间 HH-mm */
  time: string;
  /**日期 YYYY-MM-DD */
  day: string;
  /**星期 */
  week: string;
  /**定时器 */
  timer: any = null;

  constructor(private http: _HttpClient) {}

  ngOnInit() {
    this.getTime();
    this.timer = setInterval(() => {
      this.getTime();
    }, 5000);
  }

  ngOnDestroy(): void {
    this.clear();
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
   * 获取当前时间
   */
  getTime() {
    this.time = format(new Date(), 'HH:mm');
    this.day = format(new Date(), 'YYYY年MM月DD日');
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
}
