import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { accountBookForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-flow-account-book-edit',
  templateUrl: './edit.component.html',
})
export class FlowAccountBookEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema1: SFSchema = {
    properties: {
      delivery_company_name: { type: 'string', title: '商业公司名称' },
      goods_name: { type: 'string', title: '货品名称' },
      business_date: { type: 'string', title: '业务月份' },
      month_book_inventory: { type: 'string', title: '本月账面库存' },
      month_delivery_company_inventory: { type: 'string', title: '本月商业库存' },
      inventory_diff_memo: { type: 'string', title: '库存差异原因' },
    },
    required: ['inventory_diff_memo'],
  };
  schema2: SFSchema = {
    properties: {
      delivery_company_name: { type: 'string', title: '商业公司名称' },
      goods_name: { type: 'string', title: '货品名称' },
      business_date: { type: 'string', title: '业务月份' },
      init_inventory: { type: 'number', title: '系统初始化库存', minimum: 0 },
    },
    required: ['init_inventory'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 40 },
    },
    $delivery_company_name: {
      widget: 'text',
      placeholder: '商业公司名称',
    },
    $goods_name: {
      widget: 'text',
      placeholder: '货品名称',
    },
    $business_date: {
      widget: 'text',
      placeholder: '业务月份',
    },
    $month_book_inventory: {
      widget: 'text',
      placeholder: '本月账面库存',
    },
    $month_delivery_company_inventory: {
      widget: 'text',
      placeholder: '本月商业库存',
    },
    $inventory_diff_memo: {
      widget: 'textarea',
      placeholder: '请填写库存差异原因',
      autosize: { minRows: 6, maxRows: 10 },
    },
    $init_inventory: {
      placeholder: '请填写系统初始化库存',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._flowService.viewDeliveryCompanyPsi(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let item = {
            id: res.data.id,
            delivery_company_name: res.data.delivery_company_manager.delivery_company_name,
            goods_name: res.data.goods_name,
            business_date: res.data.business_date,
            month_book_inventory: res.data.this_month_book_inventory,
            month_delivery_company_inventory: res.data.this_month_delivery_company_inventory,
            init_inventory: res.data.init_inventory,
            inventory_diff_memo: res.data.inventory_diff_memo,
          }
          this.i = item;
        }
      });
    }
  }

  /**
   * 提交
   * @param {any} accountBookForm
   */
  save(value: accountBookForm) {
    this._flowService.editDeliveryCompanyPsi(value.id, value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
