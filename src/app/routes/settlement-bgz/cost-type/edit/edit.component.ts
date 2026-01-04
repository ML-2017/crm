import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-bgz-cost-type-edit',
  templateUrl: './edit.component.html',
})
export class SettlementBgzCostTypeEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '名称' },
    },
    required: ['name'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请填写费用类型名称',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementApplyBgzService: SettlementApplyBgzService) {
      super(_injector);
    }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.costTypeView(this.record.id).subscribe((res) => {
        if(res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.costTypeEdit(this.record.id, value).subscribe(res => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementApplyBgzService.costTypeAdd(value).subscribe(res => {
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
