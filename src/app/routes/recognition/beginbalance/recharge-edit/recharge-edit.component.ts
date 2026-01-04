import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { RecognitionService } from '../../../../service/recognition.service';

@Component({
  selector: 'app-recognition-beginbalance-recharge-edit',
  templateUrl: './recharge-edit.component.html',
})
export class RecognitionBeginbalanceRechargeEditComponent implements OnInit {
  record: any = {};
  schema: SFSchema = {
    properties: {
      amount: { type: 'number', title: '充值金额' },
      recharge_memo: { type: 'string', title: '备注' },
    },
    required: ['amount'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $amount: {
      placeholder: '请填写充值金额，可以为正负数',
    },
    $recharge_memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _recognitionService: RecognitionService,
  ) { }

  ngOnInit(): void { }

  save(value: any) {
    this._recognitionService.rechargeBegin(this.record.id, value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
