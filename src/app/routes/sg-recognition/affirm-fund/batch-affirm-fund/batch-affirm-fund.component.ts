import { Component, OnInit, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { CacheService } from '@delon/cache';

@Component({
  selector: 'app-sg-recognition-batch-affirm-fund',
  templateUrl: './batch-affirm-fund.component.html',
})
export class SgRecognitionBatchAffirmFundComponent implements OnInit {
  record: any = {};
  i: any;
  sg_payment_ids: number[];
  /** 所属公司 */
  sys_company_id: any;
  @ViewChild('sf', { static: false }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      skxtype: { type: 'string', title: '款项类型', enum: this._cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'], readOnly: true },
    },
    required: ['skxtype'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $skxtype: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择款项类型',
    },
  };

  constructor(
    private modal: NzModalRef,
    public _sgRecognitionService: SgRecognitionService,
    private _cacheService: CacheService,
  ) { }

  ngOnInit(): void {
    this.i.skxtype = 3
  }

  /**
   * 提交
   */
  save(value: any) {
    let params = {
      sg_payment_ids: this.sg_payment_ids,
      sys_company_id: this.sys_company_id,
      skxtype: value.skxtype
    }
    this._sgRecognitionService.paymentBatch(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
