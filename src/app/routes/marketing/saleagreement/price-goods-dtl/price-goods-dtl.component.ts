import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { BaseForm } from '../../../base-form';
import { goodsPriceConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-saleagreement-price-goods-dtl',
  templateUrl: './price-goods-dtl.component.html',
})
export class MarketingSaleagreementPriceGoodsDtlComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any = {};
  /** 主单数据 */
  mainRecord: any;
  /** 协议主单ID */
  agreementId: number;

  schema: SFSchema = {
    properties: {
      prices_ids: { type: 'string', title: '货品' },
    },
    required: ['prices_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $prices_ids: {
      widget: 'select-modal',
      placeholder: '请选择价格货品',
      config: goodsPriceConfig({}, 'checkbox'),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _saleagreementService: SaleagreementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$prices_ids.config.params = {
      disabled: 1,
      customer_id: this.mainRecord.customer_id,
      sys_company_id: this.mainRecord.sys_company_id,
      creator_id: this.mainRecord.creator_id,
    };
  }

  save(value: any) {
    const params = Object.assign({ agreement_id: this.agreementId }, value);
    this._saleagreementService.batchPriceAddDtl(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
