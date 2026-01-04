import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { deepGet } from '../../../../utils/utils-function';
import { first } from 'lodash';
import { adjustPromotionalPricesConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-settlement-account-adjust-promotional-prices',
  templateUrl: './adjust-promotional-prices.component.html',
})
export class SettlementApplyAccountAdjustPromotionalPricesComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  saleRecord: any = {};
  schema: SFSchema = {
    properties: {
      sale_record_dtl_id: { type: 'string', title: '选择备案' },
    },
    required: ['sale_record_dtl_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sale_record_dtl_id: {
      widget: 'select-modal',
      placeholder: '请选择备案',
      config: adjustPromotionalPricesConfig({}),
      change: (item) => {
        this.saleRecord = first(item);
      }
    }
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$sale_record_dtl_id.config.params = {
      goods_id: deepGet(this.record, 'goods.id'),
      promoter_id: deepGet(this.record, 'promoter_id'),
      creator_id: deepGet(this.record, 'creator_id'),
      terminal_id: deepGet(this.record, 'terminal_id'),
    }
  }

  save() {
    this.modal.close(this.saleRecord);
  }

  close() {
    this.modal.destroy();
  }
}
