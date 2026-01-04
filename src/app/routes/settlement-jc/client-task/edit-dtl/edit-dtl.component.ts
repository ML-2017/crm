import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import {
  goodsDataListConfig,
  companyConfig
} from '../../../../selects/index.select';
import { centralizedProcurementTaskGoodsForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-settlement-jc-client-task-edit-dtl',
  templateUrl: './edit-dtl.component.html',
})
export class SettlementApplyJcClientTaskEditDtlComponent extends BaseForm
  implements OnInit {
  record: any = {};
  mainData: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      goods_id: { type: 'string', title: '货品' },
      delivery_company_id: { type: 'string', title: '配送公司', },
      delivery_price: { type: 'number', title: '商业配送价(元/盒)', minimum: 0 },
      delivery_rate: { type: 'number', title: '标准配送费率(%)', default: 3, minimum: 0 },
      bid_price: { type: 'number', title: '中标价(元/盒)', minimum: 0 },
      basis_price: { type: 'number', title: '基内价(元/盒)', minimum: 0 },
      outside_basis_price: { type: 'number', title: '基外价(元/盒)', minimum: 0 },
    },
    required: [
      'goods_id',
      'delivery_price',
      'delivery_rate',
      'bid_price',
      'basis_price',
      'outside_basis_price',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataListConfig({ params: {}, attr: 'goods' }),
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({ params: {}, attr: 'delivery_company', }),
    },
    $delivery_price: {
      precision: 2,
      placeholder: '商业配送价(元/盒)',
    },
    $delivery_rate: {
      precision: 2,
      placeholder: '标准配送费率(%)',
    },
    $bid_price: {
      precision: 2,
      placeholder: '中标价(元/盒)',
    },
    $basis_price: {
      placeholder: '基内价(元/盒)',
    },
    $outside_basis_price: {
      precision: 2,
      placeholder: '基外价(元/盒)',
    },

  };

  constructor(
    private modal: NzModalRef,
    public _settlementJcService: SettlementJcService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$goods_id.config.params = {
      sys_company_id: this.mainData.sys_company_id,
      goods_class_id: this.mainData.goods_class_id
    };
    this.ui.$delivery_company_id.config.params = {
      sys_company_id: this.mainData.sys_company_id
    };
    if (this.record.id > 0) {
      this._settlementJcService.viewTaskGoods(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: centralizedProcurementTaskGoodsForm) {
    value = this.filterAttribute(value);
    value.task_id = this.mainData.id
    if (this.record.id > 0) {
      this._settlementJcService.editTaskGoods(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementJcService.addTaskGoods(value).subscribe(res => {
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
