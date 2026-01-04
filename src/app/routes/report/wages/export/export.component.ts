import { Component, OnInit, Injector } from '@angular/core';
import { NzFormatEmitEvent, NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CacheService } from '@delon/cache';
import { ReportService } from 'app/service/report.service';

@Component({
  selector: 'app-report-wages-export',
  templateUrl: './export.component.html',
})
export class ReportWagesExportComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;
  nodes = [
    {
      title: '入职应付工资金额',
      key: 'salary-ticket',
      selectable: true,
      checked: true,
      disabled: true
    }
  ];

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _reportService: ReportService,
    private fb: FormBuilder,
    private _cacheService: CacheService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      month: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record) {
      this.validateForm.patchValue(this.record);
    }
  }

  /** 结束日期禁用条件 */
  disabledDate = (endValue: Date): boolean => {
    if (!endValue) {
      return false;
    }
    return endValue > (new Date());
  }

  /** 提交生成表单 */
  submitForm(value: any) {
    this.dateFormat(value, 'month', "YYYY-MM-DD");

    this._cacheService.set('wages_edit_val', value);

    this._reportService.generateWages(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  close() {
    this.modal.destroy();
  }
}
