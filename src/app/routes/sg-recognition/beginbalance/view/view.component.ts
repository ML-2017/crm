import { Component, OnInit, Injector } from '@angular/core';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';

@Component({
  selector: 'app-recognition-beginbalance-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class SgRecognitionBeginbalanceViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 细单请求接口 */
  detailUrl: string;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门名称', index: 'dept', render: 'dept' },
    { title: '款项类型', index: 'skxtype_name' },
    { title: '打款人', index: 'payer', render: 'payer' },
    { title: '余额', index: 'zk_money' },
    { title: '状态', index: 'status_name' },
    { title: '创建日期', index: 'created_at' },
  ];
  /** 明细记录 */
  detailColumns: STColumn[] = [
    { title: '期初余额ID', index: 'begin_balance_id' },
    { title: '充值金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '货款核销ID', index: 'hkhx_id' },
    { title: '备注', index: 'memo' },
    { title: '操作人', index: 'creator.id', render: 'creator' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '更新日期', type: 'date', index: 'updated_at' },
  ];

  constructor(
    private _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
    private _commonService: CommonService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void { }

  /** 下一条 */
  next(): void { }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `SG期初余额-查看(${this.record.id})`;
    }
    this.detailUrl = `/sg/begin-balance/dtl/list?sg_begin_balance_id=${this.record.id}`;
    // 查看
    this.i = await this._sgRecognitionService.viewBeginBalance(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));
  }
}
