import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementPayeeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-settlement-apply-edit',
  templateUrl: './payee-form.component.html',
})
export class SettlementApplyEditComponent extends BaseForm implements OnInit {
  mainData: any = {};
  record: any = {};
  stApply: any
  i: any;
  /** 结算主单ID */
  settementId: number;
  /** 收款人 */
  payeeList: any[];

  schema: SFSchema = {
    properties: {
      payment_type: {
        type: 'string',
        title: '付款类型',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FK_TYPE'],
      },
      payee_id: { type: 'string', title: '收款人' },
      bank_deposit: { type: 'string', readOnly: true, title: '开户行' },
      bank_account: { type: 'string', readOnly: true, title: '银行账号' },
      money: { type: 'number', title: '付款金额', minimum: 0 },
      oa_code: { type: 'string', title: 'OA流水单号' },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'payment_type',
      'payee_id',
      'bank_deposit',
      'bank_account',
      'money',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $payment_type: {
      widget: 'select',
      placeholder: '请选择付款类型',
    },
    $payee_id: {
      widget: 'select',
      placeholder: '请选择收款人',
      allowClear: true,
      asyncData: () => {
        return this._saleRecordService.queryPayeeList({ promoter_name: this.mainData.promoter.name, filter_repeat: 1, creator_id: this.mainData.creator_id, status: 1 }).pipe(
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
      placeholder: '请选择收款人，自动获取数据!',
    },
    $bank_account: {
      placeholder: '请选择收款人，自动获取数据!',
    },
    $money: {
      placeholder: '请填写付款金额',
    },
    $oa_code: {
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
    private _settlementJcService: SettlementJcService,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementJcService
        .payeeListSettlementView(this.record.id)
        .subscribe(res => {
          if (res.code === 0) {
            res.data.bank_deposit = res.data.payee.bank_deposit
            res.data.bank_account = res.data.payee.bank_deposit
            this.i = res.data;
          }
        });
    } else {
      setTimeout(() => {
        this.sf.setValue('/money', this.mainData.payment - this.stApply._oldData.sum_fk_money);
      }, 100);
    }
  }

  save(value: SettlementPayeeForm) {
    if (this.record.id > 0) {
      this._settlementJcService
        .payeeListEdit(this.record.id, value)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      value = Object.assign(value, { settlement_id: this.settementId });
      this._settlementJcService.payeeListAdd(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
