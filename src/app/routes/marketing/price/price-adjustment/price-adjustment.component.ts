import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { PriceService } from '../../../../service/price.service';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { AdjustPriceForm } from '../../../../interface/from.interface';
import { ModalHelper } from '@delon/theme';
import { MarketingPriceAffectDataComponent } from '../affect-data/affect-data.component';
import { priceGoodsDgConfig } from '../../../../selects/index.select';
@Component({
  selector: 'app-marketing-price-price-adjustment',
  templateUrl: './price-adjustment.component.html',
})
export class MarketingPricePriceAdjustmentComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  modalHelper: ModalHelper;
  schema: SFSchema = {
    properties: {
      dept_goods_id: { type: 'string', title: '货品信息' },
      type: {
        type: 'string',
        title: '调价模式',
        enum: this.cacheService.getNone('ddl')['PRICE_ADJUST.ADJUST_TYPE'],
      },
      money: { type: 'number', title: '调价值(±元)' },
      formName: {
        type: 'string',
        title: '查看影响数据',
      },
      memo: { type: 'string', title: '备注' },
    },
    required: ['dept_goods_id', 'type', 'money'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $dept_goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: priceGoodsDgConfig({
        attr: 'dept_goods', params: { disabled: 0, is_price: 1 }, searchSchema: <SFUISchema>{
          properties: {
            goods_id: {
              type: 'string',
              title: '货品ID',
            },
            goods_name: {
              type: 'string',
              title: '货品名称',
            },
            goods_type: {
              type: 'string',
              title: '货品规格',
            }
          }
        }
      }),
    },
    $type: {
      placeholder: '请选择调价模式',
    },
    $money: {
      precision: 3,
      placeholder: '请填写调价值(元)',
    },
    $formName: {
      widget: 'custom',
      btnText: '查看影响数据'
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 4 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _priceService: PriceService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {AdjustPriceForm} value
   */
  save(value: AdjustPriceForm) {
    value = this.filterAttribute(value);
    this._priceService.adjustPrice(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(res.data && res.data.id);
      }
    });
  }

  close() {
    this.modal.destroy();
  }

  /** 查看影响数据 */
  checkData() {
    this.modalHelper
      .createStatic(MarketingPriceAffectDataComponent, { i: { id: 0 }, record: this.sf.value }, { size: 1200 })
      .subscribe(() => { });
  }
}
