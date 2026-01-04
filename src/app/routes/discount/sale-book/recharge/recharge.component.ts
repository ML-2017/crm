import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DiscountService } from '../../../../service/discount.service';
import { RechargeSaleDiscountForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-discount-sale-book-recharge',
  templateUrl: './recharge.component.html',
})
export class DiscountSaleBookRechargeComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  isEdit: Boolean = false;
  schema: SFSchema = {
    properties: {
      source_type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['SALE_DISCOUNT_DTL.SOURCE_TYPE'],
        readOnly: true,
        default: 4
      },
      money: { type: 'number', title: '金额(元)' },
      remark: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['source_type', 'money'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $source_type: {
      placeholder: '请选择类型',
      widget: 'select',
      change: (value) => {
        if (value) {
          this.ui.$delivery_company_id.config.params.source_type = value;
        }
      },
    },
    $money: {
      precision: 2,
      placeholder: '请输入金额',
    },
    $remark: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _discountService: DiscountService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.isEdit) {
      this.schema.properties.money.readOnly = true; // 编辑时金额只读
    }
  }

  /**
   * 提交
   */
  save(value: RechargeSaleDiscountForm) {
    if (this.isEdit) {
      this._discountService.editRemarkDtl(this.record.id, { remark: value.remark }).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._discountService.rechargeSaleDiscount(this.record.id, value).subscribe((res) => {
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
