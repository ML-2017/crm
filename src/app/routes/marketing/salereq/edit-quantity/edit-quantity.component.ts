import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { SalereqService } from '../../../../service/salereq.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-marketing-salereq-edit-quantity',
  templateUrl: './edit-quantity.component.html',
})
export class MarketingSalereqEditQuantityComponent extends BaseForm
  implements OnInit {
  mainData: any = {};
  record: any = {};
  i: any;

  /** 主单数据 */
  master_record: any;
  schema: SFSchema = {
    properties: {
      quantity: { type: 'number', title: '发货数量' },
    },
    required: [
      'quantity'
    ],
  };

  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $quantity: {
      placeholder: '请填写发货数量',

    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService,
    public goodsService: GoodsService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.goodsService.queryGoodsStockItem({
        show_used: 1,
        except_used_for_dtl: this.record.sale_request_dtl_id,
        show_back_of_manager: this.deepGet(this.mainData, 'creator.id'),
        material_id: this.record.material_id,
        storehouse_id: this.record.storehouse_id,
        batch_no: this.record.batch_no,
        sys_company_id: this.mainData.sys_company_id
      }).subscribe((res) => {
        if (res.code === 0) {
          if (this.mainData.type != 2) {
            this.schema.properties.quantity.description = `剩余可用量: ${res.data.usable_quantity || 0}`;
            this.schema.properties.quantity.maximum = res.data.usable_quantity;
          }
          this.i = {
            quantity: this.record.quantity,
          };
        }
      });
    }
  }

  save(value: { id: number, quantity: number }): void {
    if (this.record.id) {
      this._salereqService.editBatchQuantity({
        id: this.record.id,
        quantity: value.quantity,
      }).subscribe((res) => {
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
