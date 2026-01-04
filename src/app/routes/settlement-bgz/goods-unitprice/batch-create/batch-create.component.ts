import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { GoodsUnitPriceService } from '../../../../service/goods_unitprice.service';


@Component({
  selector: 'app-settlement-bgz-goods-unitprice-batch-create',
  templateUrl: './batch-create.component.html',
})
export class SettlementBgzGoodsUnitpriceBatchCreateComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '年度' },
    },
    required: ['year'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 60,
      grid: { span: 24 },
    },
    $year: {
      widget: 'date',
      mode: 'year', 
      format: 'YYYY',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _goodsUnitPriceService: GoodsUnitPriceService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (!this.record.id) {
      this.schema.properties.year.default = new Date();
    }
  }

  save(value: any) {
    this._goodsUnitPriceService.batchAdd(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
