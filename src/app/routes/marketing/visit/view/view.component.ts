import { Component, OnInit, Injector } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { ViewBasis } from '../../../view-basis';

@Component({
  selector: 'app-marketing-visit-view',
  templateUrl: './view.component.html',
  styleUrls: ['../visit-view.less'],
})
export class MarketingVisitViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  data: any;
  headerColumn: any[] = [
    { title: 'ID', index: 'id' },
    { title: '客户', index: 'customer_name' },
    { title: '时间', index: 'visit_date' },
    { title: '形式', index: 'visit_form' },
    { title: '回访任务', index: 'return_task' },
    { title: '回访', index: 'is_returned' },
    { title: '创建人', index: 'created_user' },
    { title: '最后修改人', index: 'updated_user' },
    { title: '内容', index: 'content', col: 1 },
  ]

  constructor(
    private _injector: Injector,
    public msgSrv: NzMessageService,
    public http: _HttpClient
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.http.get(`/marketing/visit/${this.record.id}`).subscribe((res) => {
      this.data = res;
    });
  }

  /** 刷新数据 */
  refresh(): void {}
  
  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {}
}
