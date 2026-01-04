import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-apply-bgz-edit-fhd-detail',
  templateUrl: './edit-fhd-detail.component.html',
})
export class SettlementApplyBgzEditFhdDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      real_js_iquantity: { type: 'number', title: '正品结算数量' },
      send_js_iquantity: { type: 'number', title: '赠品结算数量' },
      real_goods_price: { type: 'number', title: '正品结算单价', minimum: 0 },
      send_goods_price: { type: 'number', title: '赠品结算单价', minimum: 0 },
    },
    required: ['real_js_iquantity', 'send_js_iquantity', 'real_goods_price', 'send_goods_price'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $certified_js_quantity: {
      placeholder: '请填写正品结算数量',
    },
    $gift_js_quantity: {
      placeholder: '请填写赠品结算数量',
    },
    $certified_js_price: {
      placeholder: '请填写正品结算单价',
    },
    $gift_js_price: {
      placeholder: '请填写赠品结算单价',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.dtlView(this.record.id).subscribe((res) => {
        if(res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if(this.record.id > 0) {
      this._settlementApplyBgzService.dtlEdit(this.record.id, value).subscribe((res) => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
