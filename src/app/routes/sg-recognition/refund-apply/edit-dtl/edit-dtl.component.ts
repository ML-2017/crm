import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { join, isEmpty } from 'lodash';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { ErrorService } from '../../../../service/error.service';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { STColumn, STChange } from '@delon/abc';
import { filterObjEmpty } from '../../../../utils/utils-function';

@Component({
  selector: 'app-sg-recognition-refund-apply-edit-dtl',
  templateUrl: './edit-dtl.component.html',
})
export class SgRecognitionRefundApplyEditDtlComponent implements OnInit {
  record: any = {};
  /** Tabs标签 */
  tabs: string[] = ['SG认款', 'SG期初', 'SG转款'];
  /** 认款数据 */
  rk: any[] = [];
  rkChecked: any[] = [];
  /** 期初数据 */
  qc: any[] = [];
  qcChecked: any[] = [];
  /** 转款数据 */
  zk: any[] = [];
  zkChecked: any[] = [];
  loading: Boolean = true
  loadingBtn: Boolean = false
  params: any = {}

  /** 认款 */
  rk_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '到款单号', index: 'payment.dk_no' },
    { title: '交易日期', index: 'payment.jy_date' },
    { title: '打款人', index: 'payer', render: 'payer' },
    { title: '款项类型', index: 'skxtype_name' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '核销金额', index: 'hx_money' },
    { title: '可用金额', index: 'useable_money' },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '部门名称', index: 'dept.name', render: 'dept' },
    { title: '行标记', index: 'payment.hbj' },
  ];
  /** 期初 */
  qc_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '款项类型', index: 'skxtype_name' },
    { title: '打款人', index: 'payer', render: 'payer' },
    { title: '余额', index: 'zk_money' },
    { title: '部门名称', index: 'dept', render: 'dept' },
  ];
  /** 转款 */
  zk_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '来源单据名称', render: 'req_type' },
    { title: '来源单号', index: 'req_id' },
    { title: '申请日期', index: 'created_at' },
    { title: '款项类型', index: 'skxtype_name' },
    { title: '打款人', index: 'payer', render: 'payer' },
    { title: '可用金额', index: 'no_hx_money' },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '部门', index: 'dept.name', render: 'dept' },
  ];
  constructor(
    private _sgRecognitionService: SgRecognitionService,
    private _errorService: ErrorService,
    private _modalService: NzModalService,
    private _modal: NzModalRef,
  ) { }

  ngOnInit(): void {
    this.params = {
      sys_company_id: this.record.sys_company_id,
      skxtype: this.record.skxtype,
      payer_id: this.record.payer_id,
      dept_id: this.record.dept_id,
      // manager_id: this.record.manager_id,
      // operator_id: this.record.operator_id,
      // delivery_company_id: this.record.delivery_company_id,
      m: 2
    }
    this.sgRkPaymentSelect()
    this.sgQcPaymentSelect()
    this.sgzkPaymentSelect()

  }

  sgRkPaymentSelect() {
    this.loading = true
    this._sgRecognitionService.sgRkPaymentSelect(this.params).subscribe(res => {
      if (res.code === 0) {
        this.rk = res.data
        this.loading = false
      }
    });
  }
  sgQcPaymentSelect() {
    this._sgRecognitionService.sgQcPaymentSelect(this.params).subscribe(res => {
      if (res.code === 0) {
        this.qc = res.data
      }
    });
  }
  sgzkPaymentSelect() {
    this._sgRecognitionService.sgzkPaymentSelect(this.params).subscribe(res => {
      if (res.code === 0) {
        this.zk = res.data
      }
    });
  }
  /**
   * 检测是否有被选中项
   * @returns {boolean}
   */
  isChecked(): boolean {
    let array = this.rkChecked.concat(
      ...[this.qcChecked, this.zkChecked],
    );
    return array.length > 0;
  }

  /**
   * 认款表格组件变更事件
   * @param {STChange} event
   */
  rkChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.rkChecked = event.checkbox;
    }
  }

  /**
   * 转款表格组件变更事件
   * @param {STChange} event
   */
  zkChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.zkChecked = event.checkbox;
    }
  }

  /**
   * 期初表格组件变更事件
   * @param {STChange} event
   */
  qcChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.qcChecked = event.checkbox;
    }
  }
  //tab
  tabsChange(value) {
    delete this.params.keyword
    if (value.index === 0) {
      this.sgRkPaymentSelect()
    } else if (value.index === 1) {
      this.sgQcPaymentSelect()
    } else {
      this.sgzkPaymentSelect()
    }
  }
  //搜索
  searchFrom(tab) {
    if (tab === 'SG认款') {
      this.sgRkPaymentSelect()
    } else if (tab === 'SG期初') {
      this.sgQcPaymentSelect()
    } else {
      this.sgzkPaymentSelect()
    }
  }
  //重置
  searchReset(tab) {
    delete this.params.keyword
    if (tab === 'SG认款') {
      this.sgRkPaymentSelect()
    } else if (tab === 'SG期初') {
      this.sgQcPaymentSelect()
    } else {
      this.sgzkPaymentSelect()
    }
  }
  /**
   * 提交
   */
  submit(): void {
    let sg_rk_ids = this.rkChecked.map(m => m.id)
    let sg_qc_ids = this.qcChecked.map(m => m.id)
    let sg_zk_ids = this.zkChecked.map(m => m.id);
    let params = {
      main_id: this.record.id,
      sg_rk_ids,
      sg_qc_ids,
      sg_zk_ids,
      sys_company_id: this.record.sys_company_id
    }
    this.loadingBtn = true
    this._sgRecognitionService.addTkDtlApply(filterObjEmpty(params)).subscribe(res => {
      if (res.code === 0) {
        this._modal.close(true);
        this.loadingBtn = false
      } else {
        this.loadingBtn = false
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
