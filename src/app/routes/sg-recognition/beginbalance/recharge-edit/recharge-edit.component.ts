import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';

@Component({
  selector: 'app-recognition-beginbalance-recharge-edit',
  templateUrl: './recharge-edit.component.html',
})
export class SgRecognitionBeginbalanceRechargeEditComponent implements OnInit {
  record: any = {};
  schema: SFSchema = {
    properties: {
      amount: { type: 'number', title: '充值金额' },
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
  };

  constructor(
    private modal: NzModalRef,
    private _sgRecognitionService: SgRecognitionService,
  ) { }

  ngOnInit(): void { }

  save(value: any) {
    this._sgRecognitionService.rechargeBeginBalance(this.record.id, value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
