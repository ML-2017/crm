import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { of } from 'rxjs';
import { format } from 'date-fns';

@Component({
  selector: 'app-settlement-payee-edit',
  templateUrl: './edit.component.html',
})
export class SettlementPayeeEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 列表页选择数据 */
  listItemData: any[];

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '明细列表' },
      pk_at: { type: 'string', title: '排款日期', default: format(new Date(), 'YYYY-MM-DD') },
      bill_office: { type: 'string', title: '开票单位' },
    },
    required: [],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'tag',
      asyncData: () => {
        return of(this.listItemData.map(m => ({ label: m.id, value: m.id })));
      }
    },
    $pk_at: {
      widget: 'date',
    },
    $bill_office: {
      placeholder: '请填写开票单位',
    }
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.schema.properties.ids.default = this.listItemData.map(m => m.id);
    if (this.record.id > 0)
      this._settlementJcService.payeeView(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
  }

  save(value: any) {
    this._settlementJcService.payeeEditPk(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
