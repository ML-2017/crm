import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnum } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { ConferenceService } from '../../../../service/conference.service';
import { filterObjEmpty } from '../../../../utils/utils-function';
import { doctorListConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-basis-conference-edit',
  templateUrl: './protocol.component.html',
})
export class BasisProtocolRecordComponent extends BaseForm implements OnInit {
  record: any = {};
  coVisitList: any = {};
  i: any;
  loadingBtn = false;
  validateForm: FormGroup;
  /** 医生 */
  doctorList: any;
  /** 医生配置 */
  doctorListConfig: selectModal = doctorListConfig({ params: {} });
  /** 是否处方产品选项 */
  prescriptionOptions: SFSchemaEnum[] = [
    { label: '是', value: 0 },
    { label: '否', value: 1 },
  ];
  constructor(
    private modal: NzModalRef,
    private _conferenceService: ConferenceService,
    private _injector: Injector,
    private fb: FormBuilder,
    private msg: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      doctor_id: [null, [Validators.required]], // 拜访医生
      doctor_name: [null, [Validators.required]], // 医生姓名
      hospital_depart_id: [null, [Validators.required]], // 拜访科室
      hospital_depart_name: [null, [Validators.required]], // 科室名称
      outpatients_num: [null, [Validators.required]], // 单门诊人次
      co_visit_goal: [null, [Validators.required]], // 协访目地
      prescription_num: [null, [Validators.required]], // 月处方盒数
      sales_num: [null, [Validators.required]], // 目标月销量
      competitive_products_name: [null, [Validators.required]], // 竞品名称
      competitive_products_sales_num: [null, [Validators.required]], // 竞品月销量
      material_usage: [null, [Validators.required]], // 物料使用情况 
    });
  }

  ngOnInit(): void {
    this.doctorListConfig.params.hospital_id = this.record.hospital.id;
    if (this.coVisitList.id > 0) {
      this._conferenceService.getCovisitRecord(this.coVisitList.id).subscribe(res => {
        if (res.code === 0) {
          const data = res.data
          this.doctorList = res.data.doctor
          this.i = res.data;
          this.validateForm.patchValue(data);
        }
      });
    }
  }
  /**
   * 医生选择回调
   * @param {any} items 当前选择的值
   */
  hospitalChange(items: any[]): void {
    this.validateForm.patchValue({
      doctor_name: items[0].doctor_name,
      hospital_depart_id: items[0].hos_depart_id,
      hospital_depart_name: items[0].dept_name,
    });
  }
  /**
   * 提交表单
   */
  submitForm(value: any) {
    let formData = value;
    formData.conferences_id = this.record.id;
    if (this.coVisitList.id > 0) {
      this._conferenceService
        .editCovisitRecord(this.coVisitList.id, filterObjEmpty(formData))
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._conferenceService
        .addCovisitRecord(filterObjEmpty(formData))
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    }

  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
