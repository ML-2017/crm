import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { GoodsService } from '../../../../service/goods.service';
import { of } from 'rxjs';
import { SFSchema, SFUISchema } from '@delon/form';
import { BatchTaxrate } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-goods-taxrate',
  templateUrl: './taxrate.component.html',
})
export class BasisGoodsTaxrateComponent implements OnInit {
  record: any = {};
  goods: any[];
  i: any;
  schema: SFSchema = {
    properties: {
      ids: { type: 'number', title: '货品' },
      tax_rate: { type: 'number', title: '税率', minimum: 0, maximum: 0.999},
    },
    required: ['ids', 'tax_rate'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'tag',
      asyncData: () => {
        return of(this.goods.map(m => ({label: m.name, value: m.id})));
      }
    },
    $tax_rate: {
      placeholder : '请填写税率;必须介于 0 - 1 之间且格式为小数',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _goodsService: GoodsService,
  ) {}

  ngOnInit(): void {
    this.schema.properties.ids.default = this.goods.map(m => m.id);
  }

  save(value: BatchTaxrate) {
    this._goodsService.batchTaxrate(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
