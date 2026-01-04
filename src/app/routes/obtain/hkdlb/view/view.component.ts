import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { ResponseListData } from '../../../../interface/basis.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { ObtainService } from '../../../../service/obtain.service';

@Component({
  selector: 'app-obtain-hkdlb-view',
  templateUrl: './view.component.html',
  styleUrls: ['../hkdlb.view.less'],
})
export class ObtainHkdlbViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  basicColumns: SVColumn[] = [
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '借支类别', index: 'type_name' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '区域经理', index: 'user', render: 'user' },
    { title: '还款金额（元）', index: 'amount' },
    { title: '还款日期', index: 'repayment_at' },
    { title: '款项来源', index: 'kx_source_text' },
    { title: '款项单号', index: 'kx_id' },
    { title: '借支额度台账ID', index: 'quota_book_id' },
    { title: '借支单ID', index: 'record_id' },
    { title: '借支金额（元）', index: 'record.amount' },
    { title: '已还金额（元）', index: 'record.amount_repaid' },
  ];
  basicMoneyColumns: SVColumn[] = [
    { title: '借支额度（元）', index: 'quota_book.quota_total' },
    { title: '可用额度（元）', index: 'quota_book.quota_usable' },
    { title: '累计借款（元）', index: 'quota_book.sum_jiekuan' },
    { title: '累计还款（元）', index: 'quota_book.sum_huankuan' },
    { title: '未还借支（元）', index: 'quota_book.sum_weihuan' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '创建时间', index: 'created_at' },
  ];

  constructor(
    private _obtainService: ObtainService,
    private _injector: Injector,
    private _modal: ModalHelper,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }



  /** 刷新数据 */
  refresh(): void {
    this.initHttpRequest();
    // 通知主列表更新
    this.dataSend.notify('honorcheck');
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }


  /** 页面初始化数据请求 */
  async initHttpRequest() {
    // 查看
    this.i = await this._obtainService.viewHkd(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

  }
}
