import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SaleActionService } from '../../../../service/sale-action.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format, isBefore, isAfter } from 'date-fns';
import {
  aliasCompanyConfig,
} from '../../../../selects/index.select';
import { cloneDeep } from 'lodash';

@Component({
  selector: 'app-sale-action-outgoing-anagement-business-add',
  templateUrl: './edit.component.html',
})
export class SaleActionOutgoingAnagementbBusinessEditComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  aliasCompanyConfig: selectModal = aliasCompanyConfig({ params: { is_my: 1 } });
  aliasCompanyData: any;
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
      delivery_company_id: [null, [Validators.required]],
      intended_visit_time: [null, [Validators.required]],
      action_plan: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record.id) {
      this.validateForm.patchValue({
        intended_visit_time: this.record.start_date
      });
    }
  }

  /**
   * 拜访日期校验
   */
  visitTimeDisabledDate = (current: Date): boolean => {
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
      intended_visit_time: format(value.intended_visit_time, 'YYYY-MM-DD HH:mm'),
    };
    this._saleActionService.addDeliveryCompanyVisit(this.record.id, formattedValue).subscribe((res) => {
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
