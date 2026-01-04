import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { VisitService } from '../../../../service/visit.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';

import {
  customerVisitConfig,
  deptGoodsSelectConfig,
  hospitalVisitConfig,
  hospitalVisitDoctorListConfig
} from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-hospital-visit-edit',
  templateUrl: './edit.component.html',
})
export class BasisHospitalVisitEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  searchSchema: SFSchema = {
    properties: {},
  };

  /** 拜访医院选择 */
  hospitalVisitConfig: selectModal = hospitalVisitConfig({ params: {} });
  /** 拜访医院 */
  hospitalVisitData: any;
  /** 拜访医院医生选择 */
  hospitalVisitDoctorConfig: selectModal = hospitalVisitDoctorListConfig({ params: {} }, 'checkbox');
  /** 拜访医生 */
  hospitalVisitDoctorData: any;
  /** 拜访客户选择 */
  customerVisitConfig: selectModal = customerVisitConfig({ params: {}, attr: 'customer' });
  /** 拜访客户 */
  customerVisitData: any;
  /** 部门货品选择 */
  deptGoodsSelectConfig: selectModal = deptGoodsSelectConfig({ params: {}, }, 'checkbox');
  /** 部门货品 */
  deptGoodsData: any;
  // 客户类型
  customerType = this.cacheService.getNone('ddl')['CUSTOMER_VISIT_CUSTOMER_TYPE'];
  // 拜访形式
  visitPurpose = this.cacheService.getNone('ddl')['HOSPITAL_VISIT_PURPOSE'];

  constructor(
    private modal: NzModalRef,
    public _visitService: VisitService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      hospital_id: [null, [Validators.required]], //医院名称
      hospital_doctors: [null], //医生姓名
      customer_id: [null], //协访客户
      goods_id: [null], //交流产品
      visit_purpose: [null, [Validators.required]], //拜访目的
      visit_time: [null, [Validators.required]], //拜访时间
      visit_content: [null], //拜访内容
      visit_address: [null], //定位
      longitude: [null], //定位
      latitude: [null], //定位
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._visitService.hospitalVisitGet(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            hospital_id: res.data.hospital_id, //医院名称
            hospital_doctors: res.data.doctor.length > 0 ? res.data.doctor.map(m => m.id) : res.data.doctor, //医生姓名
            customer_id: res.data.customer_id, //协访客户
            goods_id: res.data.goods_list.length > 0 ? res.data.goods_list.map(m => m.id) : res.data.goods_list, //交流产品
            visit_purpose: res.data.visit_purpose, //拜访目的
            visit_time: res.data.visit_status == 0 ? res.data.intended_visit_time : res.data.visit_time, //拜访时间
            visit_content: res.data.visit_content, //拜访内容
            visit_address: res.data.visit_address, //定位
          });
          this.i = res.data;
          this.hospitalVisitDoctorConfig.params['hospital_id'] = res.data.hospital_id;
          this.deptGoodsData = res.data.goods_list
          this.hospitalVisitDoctorData = res.data.doctor
          this.customerVisitData = {
            id: res.data.customer_id,
            name: res.data.customer_name
          }
          this.hospitalVisitData = {
            id: res.data.hospital_id,
            name: res.data.hospital_name
          }
        }
      });
    }
  }
  /** 客户选择回调 */
  hospitalChange(value): void {
    if (value.length > 0) {
      this.hospitalVisitDoctorConfig.params['hospital_id'] = value[0].id;
    }
  }

  /** 医生选择接口数据预处理 */
  doctorRes = (data: any[]): any[] => {
    data.forEach((item) => {
      item.name = item.doctor_name;
    });
    return data;
  };
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      value.visit_time = format(value.visit_time, 'YYYY-MM-DD HH:mm')
      this._visitService.hospitalVisitEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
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
