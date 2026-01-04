import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-marketing-invoice-generate-fhd',
  templateUrl: './generate-fhd.component.html',
})
export class MarketingInvoiceGenerateFhdComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any = {};
  schema: SFSchema = {
    properties: {
      quantity: { type: 'number', title: '数量' },
    },
    required: ['quantity'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 60,
      grid: { span: 24 },
    },
    $quantity: {
      placeholder: '请填写流向数量',
    },
  };

  

  constructor(
    private modal: NzModalRef,
    private _drugFlowService: DrugFlowService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.sf.setValue('/quantity', this.record.sy_flow_quantity);
    }, 100);
  }
  
  save(value: any) {
    value['fhd_id'] = this.record.id;
    this._drugFlowService.generateByFhd(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
