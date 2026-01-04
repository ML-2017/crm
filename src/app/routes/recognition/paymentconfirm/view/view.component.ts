import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { TableColumn } from '../../../../interface/table-column.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { RecognitionPaymentconfirmlistEditComponent } from '../../paymentconfirmitem/edit/edit.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-recognition-paymentconfirm-view',
  templateUrl: './view.component.html',
  styleUrls: ['../paymentconfirm.view.less'],
})
export class RecognitionPaymentconfirmViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 细单数据 */
  paymentDtl: any;
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '到款单号', index: 'dk_no' },
    { title: '到款日期', index: 'jy_date' },
    { title: '配送公司', index: 'cus_name', render: 'cus_name' },
    { title: '行标记', index: 'hbj' },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'qr_money' },
    { title: '未确认金额', index: 'ye_money' },
    { title: '对方名称', index: 'recipient' },
    { title: 'JS科目', index: 'bank_name', render: 'bank_name' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 审核人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'verifier.id' },
    { title: '姓名', index: 'verifier.name' },
    { title: '部门', index: 'verifier.dept_name' },
  ];

  /** 电汇认款细单 */
  paymentColumns: STColumn[] = [
    { title: '行号', index: 'id', type: 'checkbox' },
    { title: '行号', index: 'id' },
    { title: '审核状态', render: 'status' },
    { title: '部门', index: 'dept_name' },
    { title: '区域经理', index: 'manager.name' },
    { title: '业务员', index: 'operator.name' },
    { title: '款项类型', index: 'ckxtype_name' },
    { title: '还借支类别', index: 'cjztype_name' },
    { title: '确认金额', index: 'iqrmoney', key: 'iqrmoney', statistical: { type: 'sum', currency: false } },
    { title: '推广保证金金额', index: 'tg_bond_money', width: '120px', key: 'tg_bond_money', statistical: { type: 'sum', currency: false } },
    { title: '创建人', index: 'creator.name' },
    { title: '审核人', index: 'verifier.name' },
    { title: '生单状态', index: 'sd_state_name' },
    { title: '备注', index: 'memo', render: 'memo', width: '120px' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this._modal
              .create(RecognitionPaymentconfirmlistEditComponent, { dh_payment_autoid: this.record.id, record }, { size: 'md' })
              .subscribe(() => this.refresh());
          }
        },
        {
          text: () => `<span class="red">删除</span>`,
          type: 'del',
          iif: (item) => item._auth.delete,
          popconfirm: true,
          click: (record) => {
            this._paymentConfirmService.removeDhDtl([record.id], this.deepGet(this.i, 'sys_company.id')).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          }
        },
        {
          text: '核销',
          iif: (item) => item._auth.hx,
          click: (record) => {
            // 自动筛选出同部门、业务员、配送公司、核销状态为未核销、付款方式为“部门借支、有推广保证金授信、无推广保证金授信、非两票制客户授信”的数据。
            this.router.navigateByUrl(
              `/marketing/invoice?skip=1&dept_ids[]=${record.dept_id}&operator_id=${record.operator_id}&delivery_company_id=${record.delivery_company_id}`,
            );
          }
        },
        {
          text: '开单',
          iif: (item) => item._auth.kd,
          click: (record) => {
            // 自动筛选当前业务员、配送公司的数据。
            this.router.navigateByUrl(
              `/marketing/salereq?operator_id=${record.operator_id}&delivery_company_id=${record.delivery_company_id}`,
            );
          }
        },
      ]
    },
  ];

  constructor(
    private _paymentConfirmService: PaymentConfirmService,
    private _injector: Injector,
    private _modal: ModalHelper,
    private _nzModalService: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.autoid = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }

  /** 新增电汇认款细单 */
  add(): void {
    this._modal
      .createStatic(RecognitionPaymentconfirmlistEditComponent, {
        i: { id: 0 },
        dh_payment_autoid: this.i.id,
        rowData: this.i,
      }, { size: 'md' })
      .subscribe(() => this.refresh());
  }

  /**
   * 审核
   * @param {boolean} isAudit (审批: true ｜ 弃审: false)
   */
  auditing(isAudit: boolean): void {
    const params: RecognitionCheckParams = {
      ids: this.getRowCheckFieldValue('id'),
      audit: isAudit,
      sys_company_id: this.deepGet(this.i, 'sys_company.id'),
    };
    this._paymentConfirmService.verify(params).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
        if (res.data[1].length > 0) {
          let msg = '';
          res.data[1].forEach(ele => {
            msg += `<p>${ele}</p>`;
          });
          this._nzModalService.warning({
            nzTitle: res.data[0],
            nzContent: msg,
          });
        }
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.paymentDtl = null;
    this.initHttpRequest();
    // 通知主列表更新
    this.dataSend.notify('paymentconfirm');
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._paymentConfirmService.removeDhDtl(ids, this.deepGet(this.i, 'sys_company.id')).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    const sysCompanyId: number = this.activatedRoute.snapshot.queryParams.sys_company_id;
    // 记录详单
    this.paymentDtl = `/payment/dh/dtl/list?dh_payment_id=${this.record.autoid}&sys_company_id=${sysCompanyId}`;
    // 查看
    this.i = await this._paymentConfirmService.view(this.record.autoid)
      .toPromise()
      .then((res) => {
        return res.data;
      }).catch(error => console.error(error));
  }
}
