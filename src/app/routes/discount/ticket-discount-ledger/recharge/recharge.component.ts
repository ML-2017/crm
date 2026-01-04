import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DiscountService } from '../../../../service/discount.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { filterSysCompany } from '../../../../utils/utils';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { merge } from 'lodash';
import { filterObjEmpty } from '../../../../utils/utils-function';
import {
  customerConfig,
  companyConfig,
  promoterConfig,
  goodsDgConfig,
  terminalConfig,
} from '../../../../selects/index.select';
import { RechargeTicketDiscountForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-discount-ticket-discount-ledger-recharge',
  templateUrl: './recharge.component.html',
})
export class DiscountTicketDiscountLedgerRechargeComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  mainRecord: any = {};
  baseData: any = {};
  schema: SFSchema = {
    properties: {
      amount: { type: 'number', title: '充值金额' },
      memo: { type: 'string', title: '备注' },
    },
    required: ['amount'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 80,
      grid: { span: 24 },
    },
    $amount: {
      placeholder: '请填写充值金额',
    },
    $memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 3, maxRows: 8 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _discountService: DiscountService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.baseData = {
        id: this.record.id,
        sys_company_name: this.deepGet(this.record, 'sys_company.name'),
        dept_name: this.deepGet(this.record, 'dept.name'),
        goods: `${this.deepGet(this.record, 'goods.name')}(${this.deepGet(this.record, 'goods.type')})`,
        delivery_company_name: this.deepGet(this.record, 'company.name'),
      }
    }
  }

  save(value: RechargeTicketDiscountForm) {
    if (this.record.id > 0) {
      this._discountService.rechargeTicketDiscountLedger(this.record.id, value).subscribe(res => {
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
