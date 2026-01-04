import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn } from '@delon/abc';
import { AchieService } from '../../../../service/achie.service';

@Component({
  selector: 'app-achie-target-terminal-flow-statistics',
  templateUrl: './flow-statistics.component.html',
  styles: [`
    .months { margin-top: 20px }
  `],
})
export class AchieTargetTerminalFlowStatisticsComponent implements OnInit {
  record: any = {};
  i: any;

  /** 月表头列配置 */
  monthsColumns: STColumn[] = [
    { title: '1月', index: 'total' },
    { title: '2月', index: 'total' },
    { title: '3月', index: 'total' },
    { title: '4月', index: 'total' },
    { title: '5月', index: 'total' },
    { title: '6月', index: 'total' },
    { title: '7月', index: 'total' },
    { title: '8月', index: 'total' },
    { title: '9月', index: 'total' },
    { title: '10月', index: 'total' },
    { title: '11月', index: 'total' },
    { title: '12月', index: 'total' },
  ];

  constructor(
    private modal: NzModalRef,
    public achieService: AchieService
  ) { }

  ngOnInit(): void {
    this.achieService.flowStatistics(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        this.i = res.data;
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
