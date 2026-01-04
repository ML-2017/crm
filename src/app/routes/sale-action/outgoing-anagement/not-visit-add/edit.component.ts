import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SaleActionService } from '../../../../service/sale-action.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format, isBefore, isAfter } from 'date-fns';
@Component({
  selector: 'app-sale-action-outgoing-anagement-not-visit-add-add',
  templateUrl: './edit.component.html',
})
export class SaleActionOutgoingAnagementNotVisitEditComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  searchSchema: SFSchema = {
    properties: {},
  };


  constructor(
    private modal: NzModalRef,
    public _saleActionService: SaleActionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      work_time: [null, [Validators.required]],
      address: [null],
      company: [null],
      partner: [null],
      target: [null, [Validators.required]],
      action_plan: [null],

    });
  }

  ngOnInit(): void {
    if (this.record.id) {
      this.validateForm.patchValue({
        work_time: this.record.start_date
      });
    }
  }

  /**
* 拜访日期校验
*/
  workTimeDisabledDate = (current: Date): boolean => {
    return (isBefore(current, format(this.record.start_date, 'YYYY-MM-DD')) ||
      new Date(format(current, 'YYYY-MM-DD')) > new Date(this.record.end_date))
  };


  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    const formattedValue = {
      ...value,
      work_time: format(value.work_time, 'YYYY-MM-DD HH:mm'),
    };
    this._saleActionService.addNonVisit(this.record.id, formattedValue).subscribe((res) => {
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

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
