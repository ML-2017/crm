import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { bindCustomerForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { customerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-promoter-management-bind-customer',
  templateUrl: './bind-customer.component.html',
})
export class BasisPromoterManagementBindCustomerComponent extends BaseForm implements OnInit {
  i: any;

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '姓名' },
      customer_ids: { type: 'string', title: '客户' },
      bound_customer_ids: { type: 'string', title: '已绑定客户', readOnly: true },
    },
    required: ['customer_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 }
    },
    $name: {
      widget: 'text',
      placeholder: '请填写推广人名称',
    },
    $customer_ids: {
      placeholder: '请选择客户',
      widget: 'select-modal',
      config: customerConfig({
        params: {},
      }, 'checkbox')
    },
    $bound_customer_ids: {
      placeholder: '请选择客户',
      widget: 'select-modal',
      config: customerConfig({
        attr: 'customers',
        params: {},
      }, 'checkbox')
    },
  }

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _promoterManage: PromoterManagementService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$customer_ids.config.params = {
      favor: 1,
      forbid_promoter_id: this.i.id,
    };
  }

  /**
   * @param {any} value
   */
  save(value: any): void {
    let params: bindCustomerForm = {
      customer_ids: value.customer_ids,
    }
    this._promoterManage.bindCustomer(this.i.id, params).subscribe((res) => {
      if (res.code === 0) {
        this.nzmodal.close(true);
      }
    });
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
