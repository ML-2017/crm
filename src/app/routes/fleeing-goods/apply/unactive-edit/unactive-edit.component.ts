import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { first, merge } from 'lodash';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { goodsDataConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-fleeing-goods-apply-unactive-edit',
  templateUrl: './unactive-edit.component.html',
})
export class FleeingGoodsApplyUnactiveEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  minData: any = {}
  schema: SFSchema = {
    properties: {
      goods_id: { type: 'string', title: '货品名称' },
      batch_no: { type: 'string', title: '批号' },
      s_batch_no: { type: 'string', title: '箱码' },
      box_code: { type: 'string', title: '盒码' },
      unactive_area: { type: 'string', title: '被窜省份/地区' },
      unactive_sales_half_year: { type: 'number', title: '被窜近半年均销量(盒)' },
      unactive_sales_month: { type: 'number', title: '被窜终端或医院的月均销量(盒)' },
      delivery_company_purchase: { type: 'string', title: '购买窜货的终端(商业公司)' },
      sale_price: { type: 'number', title: '购买售价(元)' },
      delivery_company_effect: { type: 'string', title: '影响到的终端或医院' },
      distance: { type: 'string', title: '被窜终端与窜货终端大概距离' },
      deal_remark: { type: 'string', title: '处理意见' },
    },
    required: [
      "goods_id",
      "batch_no",
      "s_batch_no",
      "box_code",
      "unactive_area",
      "delivery_company_purchase",
      "sale_price"
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 190,
      grid: { span: 24 },
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataConfig({ params: { disabled: 0 }, attr: 'goods' }),
    },
    $batch_no: {
      placeholder: '请填写批号',
    },
    $s_batch_no: {
      placeholder: '请填写箱码',
    },
    $box_code: {
      placeholder: '请填写盒码',
    },
    $unactive_area: {
      placeholder: '请填写被窜省份/地区',
    },
    $unactive_sales_half_year: {
      placeholder: '请填写被窜近半年月均销量（盒）',
    },
    $unactive_sales_month: {
      placeholder: '请填写被窜终端或医院的月均销量（盒）',
    },
    $delivery_company_purchase: {
      placeholder: '请填写购买窜货的终端（商业公司）',
    },
    $sale_price: {
      placeholder: '请填写购货售价（元）',
    },
    $delivery_company_effect: {
      placeholder: '请填写影响到的终端或医院',
    },
    $distance: {
      placeholder: '请填写被窜终端与窜货终端大概距离',
    },
    $deal_remark: {
      placeholder: '请填写处理意见',
      widget: 'textarea',
      autosize: { minRows: 3, maxRows: 8 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _fleeingGoodsService: FleeingGoodsService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._fleeingGoodsService.viewFleeingGoodsApplyDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data: any = {}
          data.goods_id = res.data.goods_id
          data.goods = res.data.goods
          data.batch_no = res.data.batch_no
          data.s_batch_no = res.data.s_batch_no
          data.box_code = res.data.box_code
          data.unactive_area = res.data.unactive_area
          data.unactive_sales_half_year = res.data.unactive_sales_half_year
          data.unactive_sales_month = res.data.unactive_sales_month
          data.delivery_company_purchase = res.data.delivery_company_purchase
          data.sale_price = res.data.sale_price
          data.delivery_company_effect = res.data.delivery_company_effect
          data.distance = res.data.distance
          data.deal_remark = res.data.deal_remark
          this.i = data;
        }
      });
    }
  }
  save(value: any) {
    if (this.record.id > 0) {
      this._fleeingGoodsService.editFleeingGoodsApplyDtl(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      value.apply_id = this.minData.id;
      this._fleeingGoodsService.addFleeingGoodsApplyDtl(value).subscribe(res => {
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
