import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { SettlementAccountFormComponent } from '../payee-form/payee-form.component';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { NzMessageService } from 'ng-zorro-antd';
@Component({
  selector: 'app-settlement-account-payee-detail-list',
  templateUrl: './list.component.html',
  styles: [`
    .box-padding {
       padding:0 15px;
    }
  `]
})
export class SettlementApplyAccountPayeeDetailListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/dtl/list_by_code?type=payees';
  record: any = {};
  searchSchema: SFSchema = {};

  /** 付款明细 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '类型', index: 'fk_type_name' },
    { title: '收款人姓名', index: 'name' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '付款金额', sort: true, render: 'fk_money', statistical: { type: 'sum', currency: false }, key: 'fk_money', renderTitle: 'fkMoneyTitle' },
    { title: '是否公司', index: 'is_company', type: 'yn', yn: { truth: 1 } },
    { title: '身份证号', index: 'id_card' },
    { title: '联系方式', index: 'mobile' },
    { title: '类型', index: 'type_name' },
    { title: '开户所在地', index: 'region' },
    { title: '银行账号', index: 'bank_account' },
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
    private _message: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 返回本单已关联付款金额
   */
  get payeeTotal(): number {
    return Number((this.st._data.reduce((total, item) => total + item.fk_money, 0)).toFixed(2));
  }

  /**
   * 返回本单未关联付款金额
   */
  get maxMoney(): number {
    return Number((this.record.pay_total - this.st._data.reduce((total, item) => total + item.fk_money, 0)).toFixed(2));
  }

  /**
   * 编辑细单单个字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editChange(value, item, instance): void {
    let params: any = {
      ids: [item.sale_record_payee_id],
      update: { fk_money: value },
      code: this.listQueryParams.code,
      type: 'payees'
    };
    this._settlementApplyService.updateSettlementDtlByCode(params).subscribe((res) => {
      instance.loading = false;
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 关联收款人 */
  add(): void {
    this.modal
      .create(
        SettlementAccountFormComponent,
        { i: { id: 0, code: this.listQueryParams.code }, maxMoney: this.maxMoney },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /** 删除收款人 */
  remove(): void {
    const saleRecordPayeeIds = this.selectedRows.map(item => item.sale_record_payee_id);
    let params = {
      code: this.listQueryParams.code,
      ids: saleRecordPayeeIds
    }
    this._settlementApplyService.removeSettlementPayee(params).subscribe(() => {
      this.reload();
    });
  }
}
