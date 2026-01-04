import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { UFService } from '../../../../service/uf.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-marketing-invoice-close-quantity',
  templateUrl: './close-quantity.component.html',
})
export class MarketingInvoiceCloseQuantityComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      quantity: { type: 'number', title: '数量' },
      desc: { type: 'string', title: '描述'},
    },
    required: ['quantity', 'desc'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 60,
      grid: { span: 24 },
    },
    $quantity: {
      placeholder: '请填写数量',
    },
    $desc: {
      placeholder: '请填写描述',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _ufService: UFService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.i = {quantity: this.deepGet(this.record, 'sy_close_quantity')};
    }
  }

  save(value: {quantity: number, desc: string}) {
    this.fhdColseForm(this.deepGet(this.record, 'id'), value);
  }

  /** 
   * 关闭数量
   * @param {number} id 行ID
   * @param {quantity: number, desc: string} 表单值
   */
  fhdColseForm(id: number, value: {quantity: number, desc: string}): void {
    this._ufService.fhdCloseNum(id, value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
