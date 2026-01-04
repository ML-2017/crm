import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { HospitalService } from '../../../../service/hospital.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';
import { filterObjEmpty } from '../../../../utils/utils-function';
import {
  hospitalDeptListConfig,
  hospitalVisitDoctorListConfig
} from '../../../../selects/index.select';
@Component({
  selector: 'app-sale-action-hospital-help-helpdefense-summarize',
  templateUrl: './edit.component.html',
})
export class SaleActionHospitalHelpHelpdefenseSummarizeComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  /** 已处方科室 */
  dept: any;
  /** 未开发科室 */
  undevelopedDepartmentData: any;
  /** 目标科室 */
  targetDepartmentData: any;
  /** 已处方科室配置 */
  hospitalDeptListConfig: selectModal = hospitalDeptListConfig({ params: {} }, 'checkbox');
  /** 已处方医生 */
  hospitalVisitData: any;
  /** 已处方医生 */
  targetDoctorData: any;
  /** 已处方医生选择 */
  hospitalVisitDoctorConfig: selectModal = hospitalVisitDoctorListConfig({ params: {} }, 'checkbox');
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _hospitalService: HospitalService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      check_month: [null, [Validators.required]],
      prescription_department: [null, [Validators.required]],
      prescription_doctor: [null, [Validators.required]],
      undeveloped_department: [null, [Validators.required]],
      target_department: [null, [Validators.required]],
      day_outpatient_number: [null, [Validators.required]],
      target_doctor: [null, [Validators.required]],
      target_sale_number: [null, [Validators.required]],
      competitor_name: [null, [Validators.required]],
      competitor_sale_number: [null, [Validators.required]],
      material_summarise_number: [null, [Validators.required]],
      next_plan: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.hospitalDeptListConfig.params.hospital_id = this.record.hospital_id;
    this.hospitalVisitDoctorConfig.params.hospital_id = this.record.hospital_id;
    if (this.record.id > 0) {
      this._hospitalService.getHospitalCollaborativeVisit(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            check_month: res.data.check_month,
            prescription_department: res.data.prescription_department.length > 0 ? res.data.prescription_department.map(m => m.id) : res.data.prescription_department,
            prescription_doctor: res.data.prescription_doctor.length > 0 ? res.data.prescription_doctor.map(m => m.id) : res.data.prescription_doctor,
            undeveloped_department: res.data.undeveloped_department.length > 0 ? res.data.undeveloped_department.map(m => m.id) : res.data.undeveloped_department,
            target_department: res.data.target_department.length > 0 ? res.data.target_department.map(m => m.id) : res.data.target_department,
            day_outpatient_number: res.data.day_outpatient_number,
            target_doctor: res.data.target_doctor.length > 0 ? res.data.target_doctor.map(m => m.id) : res.data.target_doctor,
            target_sale_number: res.data.target_sale_number,
            competitor_name: res.data.competitor_name,
            competitor_sale_number: res.data.competitor_sale_number,
            material_summarise_number: res.data.material_summarise_number,
            next_plan: res.data.next_plan,
          });
          res.data.prescription_department.forEach(ele => {
            ele.name = ele.dept_name
          });
          res.data.prescription_doctor.forEach(ele => {
            ele.name = ele.doctor_name
          });
          res.data.undeveloped_department.forEach(ele => {
            ele.name = ele.dept_name
          });
          res.data.target_department.forEach(ele => {
            ele.name = ele.dept_name
          });
          res.data.target_doctor.forEach(ele => {
            ele.name = ele.doctor_name
          });
          this.dept = res.data.prescription_department
          this.hospitalVisitData = res.data.prescription_doctor
          this.undevelopedDepartmentData = res.data.undeveloped_department
          this.targetDepartmentData = res.data.target_department
          this.targetDoctorData = res.data.target_doctor
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交表单
   */
  submitForm(value: any) {
    let formData = value;
    formData.prescription_department = [...formData.prescription_department].toString();
    formData.prescription_doctor = [...formData.prescription_doctor].toString();
    formData.undeveloped_department = [...formData.undeveloped_department].toString();
    formData.target_department = [...formData.target_department].toString();
    formData.target_doctor = [...formData.target_doctor].toString();
    formData.check_month = format(formData.check_month, 'YYYY-MM-DD');
    this._hospitalService
      .summariseHospitalCollaborative(this.record.id, filterObjEmpty(formData))
      .subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
  }
  /** 医生选择接口数据预处理 */
  doctorRes = (data: any[]): any[] => {
    data.forEach(item => {
      item.name = item.doctor_name;
    });
    return data;
  };

  /** 科室选择接口数据预处理 */
  departmentRes = (data: any[]): any[] => {
    data.forEach(item => {
      item.name = item.dept_name;
    });
    return data;
  };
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
