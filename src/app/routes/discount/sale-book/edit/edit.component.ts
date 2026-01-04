import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DiscountService } from '../../../../service/discount.service';
import { GoodsService } from '../../../../service/goods.service';
import { ufCustomerConfig } from '../../../../selects/index.select';
import { SaleDiscountForm } from '../../../../interface/from.interface';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-discount-sale-book-edit',
  templateUrl: './edit.component.html',
})
export class DiscountSaleBookEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies'))
      },
      type: { type: 'string', title: '折扣类型', enum: this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE'] },
      operator_id: { type: 'string', title: '业务员' },
      dept_id: { type: 'string', title: '部门名称' },
      is_performance: {
        type: 'string',
        title: '是否计入业绩',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 1
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
        default: 1
      },
    },
    required: ['sys_company_id', 'type', 'dept_id', 'operator_id', 'is_performance', 'status'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      change: (value) => {
        if (value) {
          this.ui.$operator_id.config.params.sys_company_id = value;
        }
      },
    },
    $type: {
      widget: 'select',
      placeholder: '请选择折扣类型',
    },
    $operator_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      config: ufCustomerConfig({ attr: 'operator', params: {} }),
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._discountService.deptOptions(),
    },
    $is_performance: {
      widget: 'select',
      placeholder: '请选择是否计入业绩',
    },
    $status: {
      widget: 'select',
      placeholder: '请选择状态',
      visibleIf: {
        status: () => {
          return this.record.id > 0;
        }
      },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _discountService: DiscountService,
    private _goodsService: GoodsService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._discountService.viewSaleDiscount(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   */
  save(value: SaleDiscountForm) {
    if (this.record.id > 0) {
      this._discountService.editSaleDiscount(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._discountService.addSaleDiscount(value).subscribe((res) => {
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
