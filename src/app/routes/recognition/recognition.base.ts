import { Injector } from '@angular/core';
import { STChange } from '@delon/abc';
import { TableBasis } from '../table-basis';
import { TransfersService } from '../../service/transfers.service';
import {
  TransfersMoneyCustomerPaymentRecognitionEditComponent
} from '../transfers-money/customer-payment/recognition-edit/recognition-edit.component';
import {
  TransfersMoneySalePaymentEditComponent
} from '../transfers-money/sale-payment/recognition-edit/recognition-edit.component';
import {
  TransfersMoneyRefundmentBailRecognitionEditComponent
} from '../transfers-money/refundment-bail/recognition-edit/recognition-edit.component';
import {
  TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent
} from '../transfers-money/goods-money-turn-margin/recognition-edit/recognition-edit.component';
import {
  TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent
} from '../transfers-money/margin-turn-goods-money/recognition-edit/recognition-edit.component';
import { TransfersMoneyMarketingTransferComponent } from '../transfers-money/marketing-transfer/marketing-transfer.component';
export class RecognitionBase extends TableBasis {
  private _transfersService: TransfersService;

  constructor(private injector: Injector) {
    super(injector);
    this._transfersService = this.injector.get(TransfersService);
  }

  /** 筛选可转款,退款数据, 条件: 已审核的，且有余额 */
  get filterBatchTransfer(): number[] {
    return this.selectedRows.filter(v => (parseFloat(v.iqrmoney) - parseFloat(v.hx_money) > 0 && (v.qr_state == 1))).map(m => m.id);
  }

  /** 检查已选数据是否包含不可操作项, 有返回[true], 没有返回[false] */
  get isIncludeNotTransfer(): boolean {
    return this.selectedRows.length < 1 ||
      this.selectedRows.some(v => (parseFloat(v.iqrmoney) - parseFloat(v.hx_money) <= 0 || v.qr_state == 0 || v.sys_company.type == 2));
  }

  /** 筛选可转款,退款数据, 条件: 已审核的，且有余额->保证金 */
  get filterBatchTransferBond(): number[] {
    return this.selectedRows
      .filter(v => (parseFloat(v.iqrmoney) - parseFloat(v.tg_bond_money) - parseFloat(v.hx_money) > 0 && v.qr_state == 1)).map(m => m.id);
  }

  /** 检查已选数据是否包含不可操作项, 有返回[true], 没有返回[false]->保证金 */
  get isIncludeNotTransferBond(): boolean {
    return this.selectedRows.length < 1 ||
      this.selectedRows.some(v => (v.qr_state == 0 || v.sd_state == 0 || v.no_hx_money <= 0 || v.ckxtype == 4 || v.sys_company.type == 2));
  }

  /** 检查已选数据是否包含不可操作项, 有返回[true], 没有返回[false]->营销转款 */
  get isIncludeNotTransferYzk(): boolean {
    return this.selectedRows.length < 1 ||
      this.selectedRows.some(v => (v.sd_state == 0 || v.no_hx_money <= 0 || v.kx_type == 4));
  }


  /** 获取转款明细ID */
  get zkIds(): number[] {
    return this.selectedRows.map(m => m.id);
  }

  /** 承兑是否可打印 */
  get isCdPrint(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(v => (v.qr_state == 1));
  }

  /** 获取所属公司 */
  get companyId(): number | string {
    return this.getRowCheckFieldValue('sys_company_id')[0];
  }

  /** 获取审核时提示语 */
  get auditingHint(): string {
    const filteredRows = this.selectedRows.filter(item => item.ckxtype === 4);
    if (filteredRows.length === 0) {
      return '确定要审核已选项？';
    }
    const ids = filteredRows.map(item => item.id).join(',');
    return `确定要审核已选项？${ids}的款项类型为'其他费用'！`;
  }

  /** 客户到款通知 */
  batchkdk(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneyCustomerPaymentRecognitionEditComponent, {
      i: { id: 0, sys_company_id: this.companyId },
      type: type,
      ids: type == 'zk' ? this.zkIds : this.filterBatchTransfer
    }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 营销转款 */
  batchYzk(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneyMarketingTransferComponent,
      {
        i: {
          id: 0, sys_company_id: this.companyId, type: type,
          ids: type == 'zk' ? this.zkIds : this.filterBatchTransfer
        },
        records: this.selectedRows
      }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 货款转保证金 */
  batchHzb(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent,
      {
        i: { id: 0, sys_company_id: this.companyId },
        type: type,
        ids: type == 'zk' ? this.zkIds : this.filterBatchTransfer
      }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 保证金转货款 */
  batchBzh(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent,
      {
        i: { id: 0, sys_company_id: this.companyId },
        type: type,
        ids: type == 'zk' ? this.zkIds : this.filterBatchTransferBond
      }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 营销付款 */
  batchYfk(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneySalePaymentEditComponent,
      {
        i: { id: 0, sys_company_id: this.companyId },
        type: type,
        ids: type == 'zk' ? this.zkIds : this.filterBatchTransfer
      }, { size: 'md' }).subscribe(() => this.reload());
  }

  /** 保证金退款 */
  batchBtk(type: 'cd' | 'dh' | 'qc' | 'zk'): void {
    this.modal.createStatic(TransfersMoneyRefundmentBailRecognitionEditComponent,
      {
        i: { id: 0, sys_company_id: this.companyId },
        type: type,
        ids: type == 'zk' ? this.zkIds : this.filterBatchTransferBond
      }, { size: 'md' }).subscribe(() => this.reload());
  }

  /**
     * 重写ST方法
     * @param {Object} list
     */
  checkboxChange(list: STChange): void {
    if (list.type === 'checkbox') {
      this.selectedRows = list.checkbox.map((m) => {
        if (m.qr_state === undefined && m.id === undefined) {
          m.qr_state = !!m.cverifyer ? 1 : 0;
          m.id = !!m.rowno ? m.rowno : m.id;
        }
        return m;
      });
      this.authControl(list);
    }
  }
}
