import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FlowService } from '../../../../service/flow.service';
import { verifyOfBatchForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-flow-batch-verify',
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
export class FlowBatchVerifyComponent extends BaseForm implements OnInit {
  ids: number[] = [];
  queryParams: any;
  record: any;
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
      sale_month: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.ids.length) {
      this._flowService.batchVerifyStatistics(this.ids).subscribe(res => {
        if (res.code === 0) {
          this.record = res.data;
        }
      });
    }

    if (this.queryParams) {
      this._flowService
        .queryAllVerifyStatistics(this.queryParams)
        .subscribe(res => {
          if (res.code === 0) {
            this.record = res.data;
          }
        });
    }
  }

  submitForm(value: verifyOfBatchForm) {
    value.sale_month = this.formatDate(value.sale_month, 'YYYY-MM');
    if (this.queryParams) {
      value = { ...value, ...this.queryParams };
      this._flowService.queryVerify(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      value.ids = this.ids;
      this._flowService.verifyOfBatch(value).subscribe(res => {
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
