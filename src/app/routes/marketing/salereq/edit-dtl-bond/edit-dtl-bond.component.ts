import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalereqService } from '../../../../service/salereq.service';
import { BondService } from '../../../../service/bond.service';
import { BondDtlEditBindForm } from '../../../../interface/from.interface';
import { bondConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-salereq-edit-dtl-bond',
  templateUrl: './edit-dtl-bond.component.html',
})
export class MarketingSalereqEditDtlBondComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 主单数据 */
  mainData: any = {};

  schema: SFSchema = {
    properties: {
      source_dtl_id: { type: 'string', title: '销售申请细单ID' },
      tg_bond_id: { type: 'string', title: '保证金' },
      money: { type: 'number', title: '金额' },
      borrow_return_time: { type: 'string', title: '归还日期', default: new Date() },
    },
    required: ['source_dtl_id', 'tg_bond_id', 'money', 'borrow_return_time'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $source_dtl_id: {
      placeholder: '请填写销售申请细单ID',
      hidden: true,
    },
    $tg_bond_id: {
      widget: 'select-modal',
      placeholder: '请选择推广保证金',
      config: bondConfig({attr: 'tg_bond'}),
    },
    $money: {
      widget: 'input',
      placeholder: '请填写推广保证金',
    },
    $borrow_return_time: {
      widget: 'date',
      visibleIf: {
        money: (value) => {
          return this.i.deal_price * this.i.quantity > value;
        }
      }
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _salereqService: SalereqService,
    private _bondService: BondService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$tg_bond_id.config.params = {
      sys_company_id: this.deepGet(this.mainData, 'sys_company_id'),
      operator_id: this.deepGet(this.mainData, 'operator_id'),
      dept_id: this.deepGet(this.mainData, 'dept.id'),
    };
    if (this.record.id > 0) {
      this._salereqService.viewDtl(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.schema.properties.source_dtl_id.default = res.data.id;
          this.schema.properties.money.maximum = parseFloat(this.deepGet(res.data, 'tg_bond.money')) + parseFloat(res.data.use_bond);
        }
      });
    }
  }

  save(value: BondDtlEditBindForm) {
    // 推广保证金不足时 0->足够, 1->不足
    if (this.i.deal_price * this.i.quantity <= this.i.use_bond) {
      value.borrow_return_time = null;
    }
    value = this.filterAttribute(value);
    this._bondService.bondDtlEditBind(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
