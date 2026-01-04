import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { join, isEmpty } from 'lodash';
import { HKHXService } from '../../../../service/hkhx.service';
import { ErrorService } from '../../../../service/error.service';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { STColumn, STChange, numberToChinese } from '@delon/abc';
import { RecognitionService } from '../../../../service/recognition.service';
@Component({
  selector: 'app-marketing-invoice-hx',
  templateUrl: './hx.component.html',
})
export class MarketingInvoiceHxComponent implements OnInit {
  record: any = {};
  /** Tabs标签 */
  tabs: string[] = ['电汇', '承兑', '期初', '转款'];
  /** 电汇数据 */
  dh: any[] = [];
  dhChecked: any[] = [];
  /** 承兑数据 */
  cd: any[] = [];
  cdChecked: any[] = [];
  /** 期初数据 */
  qc: any[] = [];
  qcChecked: any[] = [];
  /** 转款数据 */
  zk: any[] = [];
  zkChecked: any[] = [];
  /** 核销成功后数据 */
  hxDoneData: any[] = [];
  /** 核销金额 */
  amount: number = null;
  /** 核销成功后显示模板 */
  @ViewChild('hxDone', { static: false }) hxDone: TemplateRef<any>;
  isShowBtn = false

  /** 电汇 */
  dh_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'id', index: 'id' },
    { title: '审核状态', render: 'status' },
    { title: '到款单号', index: 'cdkvouchid' },
    { title: '确认日期', index: 'ddate' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '核销金额', index: 'hx_money' },
    {
      title: '剩余可核销',
      index: '',
      format: item =>
        `${(parseFloat(item.iqrmoney) - parseFloat(item.hx_money)).toFixed(3)}`,
    },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '部门', index: 'dept.name', render: 'dept' },
  ];
  /** 承兑 */
  cd_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '确认日期', index: 'created_at' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '核销金额', index: 'hx_money' },
    {
      title: '剩余可核销',
      index: '',
      format: item =>
        `${(parseFloat(item.iqrmoney) - parseFloat(item.hx_money)).toFixed(3)}`,
    },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '部门', index: 'dept.name', render: 'dept' },
  ];
  /** 期初 */
  qc_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '业务员', index: 'cpersonname', render: 'cperson' },
    { title: '客户', index: 'ccusname', render: 'customer' },
    { title: '类型', index: 'type_name' },
    { title: '账款余额', index: 'zk_money' },
    { title: '保证金', index: 'bzj_money' },
    { title: '状态', index: 'status_name' },
  ];
  /** 核销成功列表 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '类别', index: 'type_name' },
    { title: '唯一编号', index: 'identifier', render: 'identifier' },
    { title: '来源单号', index: 'sale_request_id' },
    { title: 'ERP发货单号', index: 'uf_dl_code' },
    { title: 'ERP发货单行编码', index: 'fhd_auto_id', render: 'fhd_auto_id' },
    { title: '发货单同步ID', index: 'fhd_id', render: 'fhd_id' },
    { title: '核销金额', index: 'amount' },
  ];
  /** 转款 */
  zk_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left', sort: { default: 'descend' } },
    { title: '款项类型', index: 'kx_type_name' },
    { title: '到款方式', index: 'dk_type_name' },
    { title: '转款类型', index: 'req_type_name' },
    {
      title: '申请日期',
      index: 'created_at',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
    },
    { title: '单位', index: 'delivery_company.name', render: 'delivery_company' },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '部门', index: 'dept.name', render: 'dept' },
    { title: '确认金额', index: 'amount' },
    { title: '核销金额', index: 'hx_money' },
    { title: '剩余可核销', index: 'no_hx_money' },
  ];
  /** 总数据 */
  listData: any
  constructor(
    public HKHXService: HKHXService,
    private _errorService: ErrorService,
    private _modalService: NzModalService,
    private _modal: NzModalRef,
    private _recognitionService: RecognitionService,
  ) { }

  ngOnInit(): void {
    this.getInfo()
  }
  //处理核销金额默认值
  getSmallerValue(a: number, b: number) {
    if ((a === 0 && b === 0) || (a === 0 && b > 0) || (a > 0 && b === 0) || (a >= 0 && b < 0)) {
      return 0;
    }
    if (a < 0 && b >= 0) {
      return a;
    }
    return Math.min(a, b);
  }
  getInfo() {
    this.HKHXService.queryPaymentItem(this.record.id).subscribe(res => {
      if (res.code === 0) {
        let data = res.data
        let sumHx = 0
        sumHx = data.dh_total.available_hx_money + data.cd_total.available_hx_money +
          data.qc_total.zk_money_total + data.zk_total.available_hx_money
        this.dh = data.dh;
        this.cd = data.cd;
        this.zk = data.zk;
        data.qc.forEach(ele => {
          if (Number(ele.zk_money) <= 0 && !this.record.sale_request.back_flag) {
            ele.disabled = true;
          }
        });
        this.qc = data.qc;
        this.listData = data
        this.amount = this.getSmallerValue(data.dhx, sumHx,)
        this.isShowBtn = true
      }
    });
  }
  /** 计算默认核销金额 */
  get getDefaultHxAmount(): string | number {
    return (parseFloat(this.record.isum ? this.record.isum : 0) -
      parseFloat(this.record.hx_money ? this.record.hx_money : 0)
    ).toFixed(2)
  }

  /**
   * 检测是否有被选中项
   * @returns {boolean}
   */
  isChecked(): boolean {
    let array = this.dhChecked.concat(
      ...[this.cdChecked, this.qcChecked, this.zkChecked],
    );
    return array.length > 0;
  }

  /**
   * 电汇表格组件变更事件
   * @param {STChange} event
   */
  dhChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.dhChecked = event.checkbox;
      this.getAllSelect()
    }
  }

  /**
   * 承兑表格组件变更事件
   * @param {STChange} event
   */
  cdChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.cdChecked = event.checkbox;
      this.getAllSelect()
    }
  }

  /**
   * 期初表格组件变更事件
   * @param {STChange} event
   */
  qcChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.qcChecked = event.checkbox;
      this.getAllSelect()
    }
  }

  /**
   * 转款表格组件变更事件
   * @param {STChange} event
   */
  zkChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.zkChecked = event.checkbox;
      this.getAllSelect()
    }
  }

  /**
   * 获取所有勾选的数据
   */
  getAllSelect() {
    let allSelectMoney = 0
    let dhCheckedMoney = this.dhChecked.reduce((acc, curr) => {
      let iqrMoney = parseFloat(curr.iqrmoney);
      let hxMoney = parseFloat(curr.hx_money);
      if (!isNaN(iqrMoney) && !isNaN(hxMoney)) {
        return acc + (iqrMoney - hxMoney);
      }
      return acc;
    }, 0);
    let cdCheckedMoney = this.cdChecked.reduce((acc, curr) => {
      let iqrMoney = parseFloat(curr.iqrmoney);
      let hxMoney = parseFloat(curr.hx_money);
      if (!isNaN(iqrMoney) && !isNaN(hxMoney)) {
        return acc + (iqrMoney - hxMoney);
      }
      return acc;
    }, 0);
    let qcCheckedMoney = this.qcChecked.reduce((acc, curr) => {
      let zkMoney = parseFloat(curr.zk_money);
      return !isNaN(zkMoney) ? acc + zkMoney : acc;
    }, 0);
    let zkCheckedMoney = this.zkChecked.reduce((acc, curr) => {
      let no_hx_money = parseFloat(curr.no_hx_money);
      return !isNaN(no_hx_money) ? acc + no_hx_money : acc;
    }, 0);
    allSelectMoney = dhCheckedMoney + cdCheckedMoney + qcCheckedMoney + zkCheckedMoney
    this.amount = this.getSmallerValue(this.listData.dhx, allSelectMoney,)
  }

  /**
   * 提交
   */
  submit(): void {
    let dhData = this.dhChecked.map(m => m.id),
      cdData = this.cdChecked.map(m => m.id),
      qcData = this.qcChecked.map(m => m.id),
      zkData = this.zkChecked.map(m => m.id);

    this.HKHXService.oneAutoHX({
      fhd_id: this.record.id,
      custom: this.isChecked() ? 1 : 0,
      dh_ids: dhData,
      cd_ids: cdData,
      qc_ids: qcData,
      zk_ids: zkData,
      amount: this.amount,
    }).subscribe(res => {
      if (res.code === 0 && isEmpty(res.data.errors)) {
        this._modal.close(true);
        this.hxDoneData = res.data.list;
        this._modalService.success({
          nzTitle: '核销结果',
          nzWidth: '1000px',
          nzBodyStyle: { padding: '24px' },
          nzContent: this.hxDone,
        });
      }
    });
  }

  close() {
    this._modal.destroy();
  }

  /**新增期初余额 */
  addBalance() {
    let params = {
      sys_company_id: this.record.sys_company_id,
      dept_id: this.record.dept.id,
      operator_id: this.record.operator_id,
      delivery_company_id: this.record.delivery_company_id,
      type: 1,
      zk_money: 0,
      bzj_money: 0,
      status: 2
    }
    this._recognitionService.addBegin(params).subscribe(res => {
      if (res.code === 0) {
        this.getInfo()
      }
    });

  }
}
