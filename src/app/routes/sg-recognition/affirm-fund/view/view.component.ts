import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { ResponseListData } from '../../../../interface/basis.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { SgRecognitionAffirmFundEditDtlmponent } from '../edit-dtl/edit-dtl.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-sg-recognition-affirm-fund-view',
  templateUrl: './view.component.html',
  styleUrls: ['../affirm-fund.view.less'],
})
export class SgRecognitionAffirmFundViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 细单数据 */
  honorcheckDtl: any;
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '到款单号', index: 'dk_no' },
    { title: '交易日期', index: 'jy_date' },
    { title: '打款人', index: 'payer.name' },
    { title: '行标记', index: 'hbj' },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'qr_money' },
    { title: '未确认金额', index: 'ye_money' },
  ];
  /** 电汇细单 */
  honorcheckColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '行号', index: 'id', width: '100px' },
    { title: '审核状态', index: 'qr_state_name', width: '100px' },
    { title: '部门', index: 'dept_name', width: '120px' },
    { title: '区域经理', index: 'manager.name', width: '100px' },
    { title: '款项类型', index: 'skxtype_name', width: '100px' },
    { title: '打款人', index: 'payment.payer.name', width: '100px' },
    { title: '单位名称', index: 'company.name', width: '100px' },
    { title: '业务员', index: 'operator.name', width: '100px' },
    { title: '确认金额', index: 'iqrmoney', width: '120px', key: 'iqrmoney', statistical: { type: 'sum', currency: false } },
    { title: '创建人', index: 'creator.name', width: '100px' },
    { title: '审核人', index: 'verifier.name', width: '100px' },
    { title: 'JS会计', index: 'jskj.name', width: '100px' },
    { title: '生单状态', index: 'sd_state_name', width: '100px' },
    { title: '备注', index: 'remark', render: 'remark', width: '120px' },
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
              .create(SgRecognitionAffirmFundEditDtlmponent, { record, i: { id: 0 } }, { size: 'md' })
              .subscribe(() => this.refresh());
          }
        },
        {
          text: () => `<span class="red">删除</span>`,
          type: 'del',
          iif: (item) => item._auth.delete,
          popconfirm: true,
          click: (record) => {
            this._sgRecognitionService.paymentDtlRemove([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          }
        }
      ]
    },
  ];

  constructor(
    public _sgRecognitionService: SgRecognitionService,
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
    this._modal.createStatic(SgRecognitionAffirmFundEditDtlmponent, {
      i: { id: 0 },
      rowData: this.i
    }, { size: 'md' }).subscribe(() => this.refresh());
  }

  /**
   * @param {number} id
   */
  getDtl(id: number): Promise<ResponseListData> {
    return this._sgRecognitionService.getPaymentSgDtlList({ sg_payment_id: id }).toPromise();
  }

  /**
   * 审核
   * @param {boolean} isAudit (审批: true ｜ 弃审: false)
   */
  auditing(isAudit: boolean): void {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.paymentDtlVerify(ids, isAudit).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.honorcheckDtl = null;
    this.initHttpRequest();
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
    this._sgRecognitionService.paymentDtlRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest() {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `SG认款-查看(${this.record.id})`;
    }
    // 查看
    this.i = await this._sgRecognitionService.viewPayment(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

    // 记录详单
    this.honorcheckDtl = await this.getDtl(this.record.id).then(res => res.data)
      .catch(error => console.error(error));
  }
}
