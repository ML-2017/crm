import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementPayeeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-settlement-account-payee-form',
  templateUrl: './payee-form.component.html',
})
export class SettlementAccountFormComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  maxMoney: number;
  code: string;
  /** 收款人 */
  payeeList: any[];

  schema: SFSchema = {
    properties: {
      fk_type: {
        type: 'string',
        title: '付款类型',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FK_TYPE'],
      },
      sale_record_payee_id: { type: 'string', title: '收款人' },
      bank_deposit: { type: 'string', readOnly: true, title: '开户行' },
      bank_account: { type: 'string', readOnly: true, title: '银行账号' },
      fk_money: { type: 'number', title: '付款金额', minimum: 0, },
      oa_no: { type: 'string', title: 'OA流水单号' },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'fk_type',
      'sale_record_payee_id',
      'bank_deposit',
      'bank_account',
      'fk_money',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $fk_type: {
      widget: 'select',
      placeholder: '请选择付款类型',
    },
    $sale_record_payee_id: {
      widget: 'select',
      placeholder: '请选择收款人',
      allowClear: true,
      asyncData: () => {
        return this._settlementApplyService.getPayeeByCode(this.i.code).pipe(
          map(m => {
            this.payeeList = m.data;
            return m.data.map(v => {
              return { label: v.name, value: v.id };
            });
          }),
        );
      },
      change: value => {
        const payee = this.payeeList.filter(v => v.id == value)[0];
        this.sf.setValue('/bank_account', payee.bank_account);
        this.sf.setValue('/bank_deposit', payee.bank_deposit);
      },
    },
    $bank_deposit: {
      placeholder: '请填写开户行',
    },
    $bank_account: {
      placeholder: '请填写银行账号',
    },
    $fk_money: {
      placeholder: '请填写付款金额',
    },
    $oa_no: {
      placeholder: '请填写泛微OA中的流水单号, 如FS22420190929322',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.schema.properties.fk_money.maximum = this.maxMoney;
    this.i.fk_money = this.maxMoney;
  }

  save(value: SettlementPayeeForm) {
    this._settlementApplyService.addSettlementPayee(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
