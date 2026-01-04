import { Component, OnInit, Input } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ErrorService } from '../../../service/error.service';
import { ResponseData } from '../../../interface/basis.interface';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'fs-async-export',
  templateUrl: './async-export.component.html',
})
export class AsyncExportComponent implements OnInit {
  @Input() params: any;
  @Input() url: string;
  @Input() btn_text: string = '导出';
  @Input() method: string = 'get';
  @Input() nz_size: string = 'default';

  constructor(
    private _http: _HttpClient,
    private _modal: NzModalService,
    private _errorService: ErrorService,
  ) { }

  ngOnInit() {

  }

  /**导出提示 */
  export() {
    this._http[this.method](this.url, this.params).subscribe(
      (res: ResponseData) => {
        if (res.code === 0) {
          this._modal.success({
            nzTitle: res.msg,
            nzContent: '请到导出中心查看导出数据~'
          });
        }
      },
      error => {
        this._errorService.message.error(error);
      },
      () => {
      },
    );
  }
}
