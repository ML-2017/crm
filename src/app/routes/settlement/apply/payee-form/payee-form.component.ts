import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementPayeeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-settlement-apply-edit',
  templateUrl: './payee-form.component.html',
})
export class SettlementApplyEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单ID */
  settementId: number;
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
      id_card_no: { type: 'string', readOnly: true, title: '身份证号' },
      bank_deposit: { type: 'string', readOnly: true, title: '开户行' },
      bank_account: { type: 'string', readOnly: true, title: '银行账号' },
      fk_money: { type: 'number', title: '付款金额', minimum: 0 },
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
        return this._saleRecordService.payeeSelect(this.settementId).pipe(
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
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyService
        .payeeSettlementView(this.record.id)
        .subscribe(res => {
          if (res.code === 0) {
            this.i = res.data;
          }
        });
    } else {
      delete this.schema.properties.id_card_no;
      this._settlementApplyService
        .payeeGetFkMoney(this.settementId)
        .subscribe(res => {
          if (res.code === 0) {
            this.sf.setValue('/fk_money', res.data && res.data.fk_money);
          }
        });
    }
  }

  save(value: SettlementPayeeForm) {
    if (this.record.id > 0) {
      this._settlementApplyService
        .payeeEdit(this.record.id, value)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      value = Object.assign(value, { settlement_id: this.settementId });
      this._settlementApplyService.payeeAdd(value).subscribe(res => {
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
