import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { STComponent } from '@delon/abc';
import { ModalHelper } from '@delon/theme';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { MarketingSalerecordPartnerEditComponent } from '../partner-edit/partner-edit.component';
import { fromEvent } from 'rxjs';
import { filter } from 'rxjs/operators';
import { cloneDeep } from 'lodash';

@Component({
  selector: 'app-marketing-salerecord-terminals-modal',
  templateUrl: './terminals-modal.component.html',
  styles: [`
    .flex {display: flex; justify-content: space-between;}
  `]
})
export class MarketingSalerecordTerminalsModalComponent extends BaseForm implements OnInit {
  record: any = {};
  terminateData: any = {};
  i: any;
  st: STComponent;
  isChangeVisible: boolean;
  /** 终端全选是否选中 */
  allTerminalSelected: boolean = false;
  /** 终端全选状态 */
  indeterminate: boolean = false;
  /**搜索框数据 */
  keyWorldValue: String = ''

  constructor(
    private modal: NzModalRef,
    public modalHelper: ModalHelper,
    public msgSrv: NzMessageService,
    public _injector: Injector,
    private _saleRecordService: SaleRecordService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.terminateData = cloneDeep(this.record)
    // 监听回车事件
    fromEvent(document, 'keyup')
      .pipe(filter((m: KeyboardEvent) => m.keyCode === 13))
      .subscribe(res => {
        this.searchInput();
      });
  }

  /**
   * 是否禁用 废除
   * @returns {boolean}
   */
  get isDisabledAbandonQuery(): boolean {
    let trueItems = this.getDetailTerminalList().filter(v => v.check)
    let useStatusSet = new Set(trueItems.map(item => item.use_status));
    let allSame = useStatusSet.size === 1;
    if (allSame) {
      return trueItems[0].use_status !== 1;
    } else {
      return true;
    }
  }

  /**
 * 是否禁用 激活
 * @returns {boolean}
 */
  get isDisabledActiveQuery(): boolean {
    let trueItems = this.getDetailTerminalList().filter(v => v.check)
    let useStatusSet = new Set(trueItems.map(item => item.use_status));
    let allSame = useStatusSet.size === 1;
    if (allSame) {
      return trueItems[0].use_status !== 0;
    } else {
      return true;
    }
  }

  getData(): void {
    this._saleRecordService.viewDtl(this.terminateData.id, false).subscribe((res) => {
      if (res.code === 0) {
        this.terminateData = res.data;
        this.allTerminalSelected = this.indeterminate = false;
        this.keyWorldValue = ''
      }
    });
  }

  /** 
   * 终端全选
   * @param {boolean} isCheck 选中状态
   */
  allTerminal(isCheck): void {
    this.setTerminalCheckStatus(isCheck);
    this.singleTerminal();
  }

  /**
   * 单个终端选择
   * @param {boolean} isCheck 选中状态
   */
  singleTerminal(isCheck?): void {
    if (this.getDetailTerminalList().every(e => !e.check)) {
      this.indeterminate = false;
      this.allTerminalSelected = false;
    } else if (this.getDetailTerminalList().every(e => e.check)) {
      this.indeterminate = false;
      this.allTerminalSelected = true;
    } else {
      this.indeterminate = true;
    }
  }

  /** 
   * 设置终端筛选框状态
   * @param {boolean} status
   */
  setTerminalCheckStatus(status: boolean): void {
    this.getDetailTerminalList().forEach((item) => {
      item.check = status;
    });
  }

  /** 获取当页明细表终端数据集合 */
  getDetailTerminalList(): any[] {
    let arr = [];
    [this.terminateData].forEach((item) => {
      if (Array.isArray(item.hy_terminals) && Array.isArray(item.custom_terminals)) {
        arr = arr.concat(item.hy_terminals).concat(item.custom_terminals);
      }
    });
    return arr;
  }

  /** 
   * 查询终端选择项
   * @returns {number[]}
   */
  queryTerminalSelected(): number[] {
    return this.getDetailTerminalList().filter(v => v.check).map(m => m.id);
  }

  /**
   * 编辑终端合伙人
   */
  editPartner(e, item): void {
    e.stopPropagation();
    e.preventDefault();
    let editData = {
      ids: [item.id],
      operator_name: item.operator_name,
      operator_phone: item.operator_phone,
      settlement_point: item.settlement_point
    };
    this.modalHelper.createStatic(MarketingSalerecordPartnerEditComponent, { i: editData, terminateData: { id: item.terminal_id } }, { size: 440 }).subscribe(() => {
      this.getData();
      this.st.reload();
    });
  }

  openPartner(): void {
    this.modalHelper.createStatic(MarketingSalerecordPartnerEditComponent, { i: { terminalIds: this.queryTerminalSelected() } }, {
      size:
        440
    }).subscribe(() => {
      this.getData();
      this.st.reload();
    });
  }

  close() {
    this.modal.destroy();
  }

  searchInput() {
    let hyTerminalList = []
    this.terminateData.hy_terminals.forEach(ele => {
      if (ele.terminal.name.indexOf(this.trim(this.keyWorldValue)) != -1) {
        hyTerminalList.push(ele)
      }
    });
    this.terminateData.hy_terminals = hyTerminalList
    let customTerminalList = []
    this.terminateData.custom_terminals.forEach(ele => {
      if (ele.terminal.name.indexOf(this.trim(this.keyWorldValue)) != -1) {
        customTerminalList.push(ele)
      }
    });
    this.terminateData.custom_terminals = customTerminalList
  }

  clearInput() {
    this.keyWorldValue = ''
    this.getData();
  }

  trim(str) {
    return str.replace(/(^\s*)|(\s*$)/g, '');
  }

  //废除
  abandon() {
    let ids = this.queryTerminalSelected()
    this._saleRecordService.terminalAbandon(ids).subscribe(res => {
      if (res.code === 0) {
        this.getData();
        this.st.reload();
      }
    });
  }

  //激活
  active() {
    let ids = this.queryTerminalSelected()
    this._saleRecordService.terminalActive(ids).subscribe(res => {
      if (res.code === 0) {
        this.getData();
        this.st.reload();
      }
    });
  }
}