import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalereqService } from '../../../../service/salereq.service';
import { stockAllocationDtlForm } from '../../../../interface/from.interface';
import {
  customerConfig,
  companyConfig,
  userConfig
} from '../../../../selects/index.select';
@Component({
  selector: 'app-marketing-underwriting-task-dtl-edit',
  templateUrl: './task-dtl-edit.component.html',
})
export class MarketingUnderwritingTaskDtlEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      province_id: { type: 'string', title: '省份', enum: this.cacheService.getNone('province'), },
      customer_id: { type: 'string', title: '业务员' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      dept_id: { type: 'string', title: '部门' },
      user_id: { type: 'string', title: '区域经理' },
      is_lock_stock: { type: 'string', title: '锁定库存', enum: this.cacheService.getNone('ddl')['STOCK_ALLOCATION.IS_LOCK_STOCK'] },
      quantity_allocation: { type: 'number', title: '分配数量' },
    },
    required: ['is_lock_stock', 'quantity_allocation'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $province_id: {
      widget: 'select',
      placeholder: '请选择省份',
      allowClear: true,
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      config: customerConfig({ attr: 'customer', params: { favor: 1 } }),
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({ params: { disabled: 1 }, attr: 'delivery_company' }),
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._salereqService.deptOptions(),
    },
    $user_id: {
      widget: 'select-modal',
      placeholder: '请选择责任人',
      config: userConfig({ attr: 'user', params: {} }),
    },
    $is_lock_stock: {
      widget: 'radio',
      placeholder: '请选择是否锁定库存',
    },
    $rel: {
      placeholder: '请填写包装量',
    }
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
      this._salereqService.viewStockAllocationDtl(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {stockAllocationDtlForm} value
   */
  save(value: stockAllocationDtlForm) {
    if (this.record.id > 0) {
      this._salereqService.editStockAllocationDtl(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._salereqService.addStockAllocationDtl(value).subscribe(res => {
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
