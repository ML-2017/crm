import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { ResponseListData } from '../../../../interface/basis.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { HonorcheckService } from '../../../../service/honorcheck.service';
import { RecognitionHonorcheckitemEditComponent } from '../../honorcheckitem/edit/edit.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-basis-customer-management-view',
  templateUrl: './view.component.html',
  styleUrls: ['../honorcheck.view.less'],
})
export class RecognitionHonorcheckViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 细单数据 */
  honorcheckDtl: any;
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
  /** 电汇细单 */
  honorcheckColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '行号', index: 'id', width: '100px' },
    { title: '审核状态', index: 'qr_state_name', width: '100px' },
    { title: '部门', index: 'dept.name', width: '120px' },
    { title: '区域经理', index: 'manager.name', width: '100px' },
    { title: '业务员', index: 'operator.name', width: '100px' },
    { title: '款项类型', index: 'ckxtype_name', width: '100px' },
    { title: '还借支类别', index: 'cjztype_name', width: '120px' },
    { title: '确认金额', index: 'iqrmoney', width: '120px', key: 'iqrmoney', statistical: { type: 'sum', currency: false } },
    { title: '推广保证金金额', index: 'tg_bond_money', width: '120px', key: 'tg_bond_money', statistical: { type: 'sum', currency: false } },
    { title: '创建人', index: 'creator.name', width: '100px' },
    { title: '审核人', index: 'verifier.name', width: '100px' },
    { title: '生单状态', index: 'sd_state_name', width: '100px' },
    { title: '备注', index: 'jzd.memo', render: 'memo', width: '120px' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this._modal
              .create(RecognitionHonorcheckitemEditComponent, { cd_payment_id: this.record.id, record: record }, { size: 'md' })
              .subscribe(() => this.refresh());
          }
        },
        {
          text: () => `<span class="red">删除</span>`,
          type: 'del',
          iif: (item) => item._auth.delete,
          popconfirm: true,
          click: (record) => {
            this._honorcheckService.removeCdDtl([record.id], this.deepGet(this.i, 'sys_company.id')).subscribe((res) => {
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
    private _honorcheckService: HonorcheckService,
    private _injector: Injector,
    private _modal: ModalHelper,
    private _nzModalService: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }

  /** 新增承兑认款细单 */
  add(): void {
    this._modal.createStatic(RecognitionHonorcheckitemEditComponent, {
      i: { id: 0 },
      cd_payment_id: this.record.id,
      rowData: this.i
    }, { size: 'md' }).subscribe(() => this.refresh());
  }

  /**
   * @param {number} id
   */
  getDtl(id: number): Promise<ResponseListData> {
    return this._honorcheckService.getPaymentCdDtlList({ cd_payment_id: id }).toPromise();
  }

  /**
   * 审核
   * @param {boolean} isAudit (审批: true ｜ 弃审: false)
   */
  auditing(isAudit: boolean): void {
    const params: RecognitionCheckParams = {
      ids: this.getRowCheckIds(),
      audit: isAudit,
      sys_company_id: this.deepGet(this.i, 'sys_company.id'),
    };
    this._honorcheckService.verify(params).subscribe((res) => {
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
    this.i = this.honorcheckDtl = null;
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

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._honorcheckService.removeCdDtl(ids, this.deepGet(this.i, 'sys_company.id')).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest() {
    // 查看
    this.i = await this._honorcheckService.view(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

    // 记录详单
    this.honorcheckDtl = await this.getDtl(this.record.id).then(res => res.data)
      .catch(error => console.error(error));
  }
}
