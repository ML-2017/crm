import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FlowService } from '../../../../service/flow.service';
import { BaseForm } from '../../../base-form';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { batchVerifyForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-flow-sales-batch-verify',
  templateUrl: './batch-verify.component.html',
  styles: [
    `
      .confirm-flow {
        align-items: flex-start;
        .ant-form-item-label {
          line-height: 26px;
        }
        .lists {
          width: calc(100% - 80px);
          .item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            line-height: 26px;
          }
        }
      }
    `,
  ],
})
export class FlowSalesBatchVerifyComponent extends BaseForm implements OnInit {
  ids: number[] = [];
  queryParams: any;
  record: any[] = [];
  i: any;
  /** 表单 */
  validateForm: FormGroup;

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
    private _fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      check_month: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.ids.length) {
      this._flowService.salesBatchVerifyStatistics(this.ids).subscribe(res => {
        if (res.code === 0) {
          this.record = res.data;
        }
      });
    }

    if (this.queryParams) {
      this._flowService
        .salesQueryAllVerifyStatistics(this.queryParams)
        .subscribe(res => {
          if (res.code === 0) {
            this.record = res.data;
          }
        });
    }
  }

  submitForm(value: batchVerifyForm) {
    value.check_month = this.formatDate(value.check_month, 'YYYY-MM-DD');
    if (this.queryParams) {
      value = { ...value, ...this.queryParams };
      this._flowService.salesQueryVerify(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      value.ids = this.ids;
      this._flowService.salesVerifyOfBatch(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close(e: MouseEvent) {
    e.preventDefault();
    this.modal.destroy();
  }
}
