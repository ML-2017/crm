import { Component, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData } from '../../../../interface/basis.interface';

@Component({
  selector: 'app-other-mervice-msg-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service-msg.less'],
})
export class OtherMerviceMsgServiceComponent implements OnInit {
  /** 栏目标题 */
  columnTitle: string[];
  /** 数据 */
  data: any;

  constructor(private _http: _HttpClient) { }

  ngOnInit() {
    this._http.get('/admin/server_info').subscribe((res: ResponseData) => {
      setTimeout(() => {
        this.data = res && res.data;
      }, 2000);
      this.columnTitle = Object.keys(res && res.data);
    });
  }

}
