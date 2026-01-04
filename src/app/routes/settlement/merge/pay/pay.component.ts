import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { of } from 'rxjs';
import { format } from 'date-fns';

@Component({
  selector: 'app-settlement-merge-pay',
  templateUrl: './pay.component.html',
})
export class SettlementMergePayComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 列表页选择数据 */
  listItemData: any[];

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '付款列表' },
      pay_at: { type: 'string', title: '付款日期', default: format(new Date(), 'YYYY-MM-DD') },
    },
    required: ['ids', 'pay_at'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'tag',
      asyncData: () => {
        return of(this.listItemData.map(m => ({label: m.name, value: m.id})));
      }
    },
    $pay_at: {
      widget: 'date',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _seetlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.schema.properties.ids.default = this.listItemData.map(m => m.id);
    if (this.record.id > 0)
    this._seetlementApplyService.payMergeView(this.record.id).subscribe(res => {
      if(res.code === 0) {
        this.i = res.data;
      }
    });
  }

  save(value: any) {
    this._seetlementApplyService.mergePay(value).subscribe(res => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
