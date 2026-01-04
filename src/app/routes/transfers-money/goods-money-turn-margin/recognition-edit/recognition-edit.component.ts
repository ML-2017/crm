import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { merge } from 'lodash';

@Component({
  selector: 'app-transfers-money-goods-money-turn-margin-recognition-edit',
  templateUrl: './recognition-edit.component.html',
})
export class TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 类型(dh|cd) */
  type: 'dh' | 'cd';
  /** 款项编号 */
  ids: number[] | string[];
  fromItemKeys: string[] = ['sys_company_id'];

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '款项编号' },
      type: { type: 'string', title: '到款方式', readOnly: true },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'ids',
      'type',
      'memo',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'text',
      placeholder: '请填写款项编号',
    },
    $type: {
      hidden: true,
      placeholder: '请选择款项类型',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 4, maxRows: 6 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _transfersService: TransfersService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.schema.properties.ids.default = this.ids.join(',');
    this.schema.properties.type.default = this.type;
  }

  save(value: any) {
    value = this.filterAttribute(merge({}, value, {ids: this.ids, sys_company_id: this.i.sys_company_id}));
    this._transfersService.hzbBatchAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
