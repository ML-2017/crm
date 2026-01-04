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
  hospitalVisitConfig,
  hospitalVisitDoctorListConfig
} from '../../../../selects/index.select';

@Component({
  selector: 'app-sale-action-outgoing-anagement-hospital-add',
  templateUrl: './edit.component.html',
})
export class SaleActionOutgoingAnagementHospitalEditComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 拜访医院选择 */
  hospitalVisitConfig: selectModal = hospitalVisitConfig({ params: {} });
  /** 拜访医院 */
  hospitalVisitData: any;
  /** 拜访医院医生选择 */
  hospitalVisitDoctorConfig: selectModal = hospitalVisitDoctorListConfig({ params: {} }, 'checkbox');
  /** 拜访医生 */
  hospitalVisitDoctorData: any;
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
      hospital_id: [null, [Validators.required]], //医院名称
      hospital_doctors: [null], //医生姓名
      intended_visit_time: [null, [Validators.required]], //拜访时间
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

  /** 客户选择回调 */
  hospitalChange(value): void {
    if (value.length > 0) {
      this.hospitalVisitDoctorConfig.params['hospital_id'] = value[0].id;
    }
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    const formattedValue = {
      ...value,
      intended_visit_time: format(value.intended_visit_time, 'YYYY-MM-DD HH:mm'),
    };
    this._saleActionService.addHospitalVisit(this.record.id, formattedValue).subscribe((res) => {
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
