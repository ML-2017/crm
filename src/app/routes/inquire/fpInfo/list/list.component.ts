import { Component, OnInit, Injector, OnDestroy } from '@angular/core';
import { TableBasis } from '../../../table-basis';
import { NzMessageService } from 'ng-zorro-antd';
import { InquireService } from '../../../../service/inquire.service';
import { cloneDeep, isEmpty } from 'lodash';
@Component({
  selector: 'app-inquire-fpInfo-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class InquireFpInfoListComponent extends TableBasis implements OnInit {
  keyword = '';
  isLoading = false;
  showTitle = '请输入查询条件';
  isShowMsg: boolean = true;
  fpData: any = {};
  constructor(
    private _injector: Injector,
    private _InquireService: InquireService,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}
  _onReuseInit() {
    // this.clear();
  }
  /**查询 */
  search(): void {
    if (!this.keyword) {
      this.msg.info('请先输入销售申请单号~');
      return;
    }
    this.isLoading = true;
    this._InquireService.getFpData(this.keyword).subscribe(res => {
      if (res.code === 0 && res.data) {
        this.isLoading = false;
        this.isShowMsg = false;
        this.fpData = res.data;
        this.msg.success('查询成功~');
      } else {
        this.isLoading = false;
        this.isShowMsg = true;
        this.showTitle = '无法查询到结果';
      }
    });
  }
  /**清空 */
  clear(): void {
    this.isShowMsg = true;
    this.showTitle = '请输入查询条件';
    this.keyword = '';
  }
}
