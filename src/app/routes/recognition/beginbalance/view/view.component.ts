import { Component, OnInit, Injector } from '@angular/core';
import { RecognitionService } from '../../../../service/recognition.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';

@Component({
  selector: 'app-recognition-beginbalance-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class RecognitionBeginbalanceViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 细单请求接口 */
  detailUrl: string;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '类型', index: 'type_name' },
    { title: '账款余额', index: 'zk_money' },
    { title: '保证金', index: 'bzj_money' },
    { title: '状态', index: 'status_name' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 明细记录 */
  detailColumns: STColumn[] = [
    { title: '期初余额ID', index: 'begin_balance_id' },
    { title: '充值金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '充值备注', index: 'recharge_memo' },
    { title: '货款核销ID', index: 'hkhx_id' },
    { title: '备注', index: 'memo' },
    { title: '操作人', index: 'creator.id', render: 'creator' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '更新日期', type: 'date', index: 'updated_at' },
  ];
  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  constructor(
    private _recognitionService: RecognitionService,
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
  prev(): void {
    this._commonService.onPage(`/begin_balance/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/begin_balance/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/recognition/beginbalance/${this.record.id}`);
    this.detailUrl = `/begin_balance/dtl/list?begin_balance_id=${this.record.id}`;
    // 查看
    this.i = await this._recognitionService.viewBegin(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));
  }
}
