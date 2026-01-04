import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalereqService } from '../../../../service/salereq.service';
import { deliveryCompanyAddressForm } from '../../../../interface/from.interface';
import { companyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-ship-address-edit',
  templateUrl: './edit.component.html',
})
export class MarketingShipAddressEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      delivery_company_id: { type: 'string', title: '商业配送公司' },
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_ADDRESS_TYPE'] },
      address: { type: 'string', title: '收货地址' },
      remark: { type: 'string', title: '申请理由' },
    },
    required: ['delivery_company_id', 'type', 'address'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '商业配送公司',
      config: companyConfig({ params: { disabled: 0, }, attr: 'delivery_company' }),
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择类型',
    },

    $address: {
      placeholder: '请填写收货地址',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $remark: {
      placeholder: '请填写申请理由',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._salereqService.getDeliveryAddress(this.record.id).subscribe((res) => {
        this.i = res.data;
      });
    }
  }

  /**
   * 提交
   * @param {deliveryCompanyAddressForm} value 发货地址表单
   */
  save(value: deliveryCompanyAddressForm) {
    if (this.record.id > 0) {
      this._salereqService.editDeliveryAddress(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._salereqService.addDeliveryAddress(value).subscribe((res) => {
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
