import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { BaseForm } from '../../../base-form';
import { goodsDataConfig } from '../../../../selects/index.select'

@Component({
  selector: 'app-marketing-saleagreement-batch-edit-dtl',
  templateUrl: './batch-edit-dtl.component.html',
})
export class MarketingSaleagreementBatchEditDtlComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any = {};
  /** 主单数据 */
  mainRecord: any;
  /** 协议主单ID */
  agreementId: number;

  schema: SFSchema = {
    properties: {
      goods_ids: { type: 'string', title: '货品' },
    },
    required: ['goods_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $goods_ids: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataConfig({params: {disabled: 1}}, 'checkbox'),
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
    this.ui.$goods_ids.config.params.sys_company_id = this.deepGet(this.mainRecord, 'sys_company.id');
  }

  save(value: any) {
    const params = Object.assign({agreement_id: this.agreementId}, value);
    this._saleagreementService.batchAddDtl(params).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
