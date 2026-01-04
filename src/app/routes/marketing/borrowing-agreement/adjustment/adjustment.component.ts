import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { AdjustmentDateForm } from '../../../../interface/from.interface';
import { format, isBefore } from 'date-fns';
@Component({
  selector: 'app-marketing-borrowing-agreement-adjustment',
  templateUrl: './adjustment.component.html',
})
export class MarketingBorrowingAgreementAdjustmentComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      expect_return_date: { type: 'string', title: '预计归还日期' },
    },
    required: ['expect_return_date'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $expect_return_date: {
      widget: 'date',
      displayFormat: 'yyyy-MM-dd',
      format: 'YYYY-MM-DD',
      disabledDate: (current: Date): boolean => {
        return isBefore(current, format(this.record.created_at, 'YYYY-MM-DD'))
      },

    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _saleagreementService: SaleagreementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.i = { expect_return_date: this.record.expect_return_date }
    }
  }
  /**
   * 提交
   * @param {AdjustmentDateForm} value
   */
  save(value: AdjustmentDateForm) {
    this._saleagreementService.adjustmentDate(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
