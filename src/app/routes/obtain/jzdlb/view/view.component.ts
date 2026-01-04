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
  selector: 'app-obtain-jzdlb-view',
  templateUrl: './view.component.html',
  styleUrls: ['../jzdlb.view.less'],
})
export class ObtainJzdlbViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 细单数据 */
  repaymentDtl: any;
  basicColumns: SVColumn[] = [
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '借支类别', index: 'type_name' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '区域经理', index: 'manager', render: 'manager' },
    { title: '借支金额（元）', index: 'amount' },
    { title: '借支日期', index: 'start_at' },
    { title: '借支额度台账ID', index: 'quota_book_id' },
    { title: '付款期限（天）', index: 'payment_days' },
    { title: '宽限期（月）', index: 'months' },
    { title: '回款周期', index: 'memo' },
  ];
  basicMoneyColumns: SVColumn[] = [
    { title: '已还金额（元）', index: 'amount_repaid' },
    { title: '未还金额（元）', index: 'amount_weihuan' },
    { title: '最新还款日期', index: 'last_repayment_at' },
    { title: '借支额度（元）', index: 'quota_book.quota_total' },
    { title: '可用额度（元）', index: 'quota_book.quota_usable' },
    { title: '累计借款（元）', index: 'quota_book.sum_jiekuan' },
    { title: '累计还款（元）', index: 'quota_book.sum_huankuan' },
    { title: '借支金额（元）', index: 'amount' },
    { title: '未还借支（元）', index: 'quota_book.sum_weihuan' },
  ];
  basicInterestColumns: SVColumn[] = [
    { title: '计息借支类别', index: 'jx_type_name' },
    { title: '计息区域经理', index: 'jx_creator', render: 'jx_creator' },
    { title: '单据计息金额', index: 'interest_amount' },
    { title: '已还计息金额', index: 'sum_interest_amount_repaid' },
    { title: '欠款计息金额', index: 'interest_amount_qiankuan' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '创建时间', index: 'created_at' },
  ];
  /** 还款明细 */
  repaymentColumns: STColumn[] = [
    { title: '单号', index: 'id', render: 'id' },
    { title: '还款日期', index: 'repayment_at' },
    { title: '金额（元）', index: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '款项信息', index: 'kx_id', render: 'kx_id' },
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


  /**
   * @param {number} id
   */
  getDtl(id: number): Promise<ResponseListData> {
    return this._obtainService.getPaymentCdDtlList({ record_id: id }).toPromise();
  }


  /** 刷新数据 */
  refresh(): void {
    this.i = this.repaymentDtl = null;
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
    this.i = await this._obtainService.viewJzd(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

    // 还款明细
    this.repaymentDtl = await this.getDtl(this.record.id).then(res => res.data)
      .catch(error => console.error(error));
  }

  /**
* 查看
* @param {any} data 行数据
*/
  viewPage(data): void {
    this.router.navigate(['/obtain/hkdlb', data.id], { queryParams: this.exportParams });
  }
}
