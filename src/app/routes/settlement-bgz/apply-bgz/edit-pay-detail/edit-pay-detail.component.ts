import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';


@Component({
  selector: 'app-settlement-apply-bgz-edit-pay-detail',
  templateUrl: './edit-pay-detail.component.html',
})
export class SettlementApplyBgzEditPayDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单ID */
  settementId: number;

  schema: SFSchema = {
    properties: {
      expend_time: { type: 'string', title: '日期' },
      money: { type: 'number', title: '支出金额' },
      abstract: { type: 'string', title: '摘要' },
      remark: { type: 'string', title: '备注' },
    },
    required: ['expend_time', 'money'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: {span: 24 },
    },
    $expend_time: {
      widget: 'date',
      placeholder: '请选择日期',
      format: 'YYYY-MM-DD HH:MM',
    },
    $money: { 
      placeholder: '请填写支出金额' 
    },
    $abstract: {
      widget: 'textarea',
      placeholder: '请填写摘要',
      autosize: { minRows: 4, maxRows: 6 },
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 4, maxRows: 6 },
    }
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.expendDtlView(this.record.id).subscribe((res) => {
        if(res.code === 0) {
          this.i = res.data;
        }
      });
    } else {
      this.schema.properties.expend_time.default = new Date();
    }
  }

  save(value: any) {
    value = Object.assign(value, {apply_id: this.settementId});
    if (this.record.id > 0) {
      this._settlementApplyBgzService.expendDtlEdit(this.record.id, value).subscribe(res => {
        if(res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._settlementApplyBgzService.expendDtlAdd(value).subscribe(res => {
        if(res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close() {
    this.nzmodal.destroy();
  }
}
