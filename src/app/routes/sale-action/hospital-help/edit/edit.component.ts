import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { HospitalService } from '../../../../service/hospital.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import {
  deptGoodsSelectConfig,
  hospitalListConfig,
  hospitalDeptListConfig,
  provinceConfig,
  collaborativeVisitConfig,
  lecturerConfig,
  goodsDataListConfig
} from '../../../../selects/index.select';
import { HospitalCollaborativeForm } from '../../../../interface/from.interface';
import { cloneDeep } from 'lodash';
@Component({
  selector: 'app-sale-action-hospital-help-edit',
  templateUrl: './edit.component.html',
})
export class SaleActionHospitalHelpEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  loadingBtn = false;
  // 协访类型
  collaboraType = this.cacheService.getNone('ddl')['COLLABORATIVE_TYPE'];
  // 产品线 
  branchingType = this.cacheService.getNone('ddl')['BRANCHING'];
  /** 医院等级 */
  hospitalLevel: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'TERMINAL.LEVEL'
  ];
  /** 终端医院 */
  hospital_data: any;
  /** 终端医院配置 */
  hospitalListConfig: selectModal = hospitalListConfig({ params: {} });
  /** 科室 */
  dept: any;
  /** 科室配置 */
  hospitalDeptListConfig: selectModal = hospitalDeptListConfig({ params: {} }, 'checkbox');
  /** 货品 */
  goods: any;
  /** 货品配置 */
  deptGoodsSelectConfig: selectModal = deptGoodsSelectConfig({}, 'checkbox');
  goodsDataListConfig: selectModal = goodsDataListConfig({}, 'checkbox');
  /**学术专员 */
  academic_specialist_data: any
  lecturerConfig: selectModal = lecturerConfig({
    params: {},
  });
  /**区域负责人 */
  area_director_data: any
  collaborativeVisitConfig: selectModal = collaborativeVisitConfig({
    params: {},
  });
  /** 是否领料 */
  pickingTypes: SFSchemaEnumType[] = [
    { label: '是', value: 1 },
    { label: '否', value: 0 },
  ];
  /** 省份 */
  provinceData: any;
  /** 省份配置 */
  provinceConfig: selectModal = provinceConfig({});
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
      collaborative_name: [null, [Validators.required]],
      collaborative_type: [null, [Validators.required]],
      product_line: [null, [Validators.required]],
      fee: [null, [Validators.required]],
      is_apply_material: [null, [Validators.required]], // 是否需领料
      apply_material_reason: [null, [Validators.required]], // 领用原由
      academic_specialist_id: [null, [Validators.required]],

      collaborative_date: [null, [Validators.required]],
      province_id: [null, [Validators.required]],
      area_director_id: [null, [Validators.required]],
      collaborative_target: [null, [Validators.required]],
      hospital_id: [null, [Validators.required]],
      level_id: [null, [Validators.required]],
      hospital_department: [null, [Validators.required]],
      goods_ids: [null, [Validators.required]],
      expert_name: [null],
      expert_level: [null],
      inner_job: [null],
      social_job: [null],
      sale_number: [null, [Validators.required]],
      apply: [[]],//领料list
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._hospitalService.getHospitalCollaborativeVisit(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            collaborative_name: res.data.collaborative_name,
            collaborative_type: res.data.colloborative_type,
            product_line: res.data.product_line,
            fee: res.data.fee,
            is_apply_material: res.data.is_apply_material,
            apply_material_reason: res.data.apply_material_reason,
            academic_specialist_id: res.data.academic_specialist_id,

            collaborative_date: res.data.collaborative_date,
            province_id: res.data.province_id,
            area_director_id: res.data.area_director_id,
            collaborative_target: res.data.collaborative_target,
            hospital_id: res.data.hospital_id,
            level_id: res.data.level_id,
            hospital_department: res.data.hospital_department_list.length > 0 ? res.data.hospital_department_list.map(m => m.id) : res.data.hospital_department_list,
            goods_ids: res.data.goods_list.length > 0 ? res.data.goods_list.map(m => m.id) : res.data.goods_list,
            expert_name: res.data.expert_name,
            expert_level: res.data.expert_level,
            inner_job: res.data.inner_job,
            social_job: res.data.social_job,
            sale_number: res.data.sale_number,
            apply: res.data.apply_material_list
          });
          this.academic_specialist_data = {
            id: res.data.academic_specialist_id,
            name: res.data.academic_specialist_name,
          }
          this.provinceData = {
            id: res.data.province_id,
            name: res.data.province_name,
          }
          this.area_director_data = {
            id: res.data.area_director_id,
            name: res.data.area_director,
          }
          this.hospital_data = {
            id: res.data.hospital_id,
            name: res.data.hospital_name,
          }
          this.goods = res.data.goods_list;
          res.data.hospital_department_list.forEach(ele => {
            ele.name = ele.dept_name
          });
          this.dept = res.data.hospital_department_list;
          this.pickingChange(res.data.is_apply_material)
          this.i = res.data;
        }
      });
    }
  }
  /** 协访类型选择项发生变化回调 */
  collaborativeableChange(value: number): void {
    if (value === 1) {
      this.validateForm.patchValue({
        academic_specialist_id: 0,
        goods_ids: null
      });
    } else {
      this.validateForm.patchValue({
        academic_specialist_id: null,
        goods_ids: null
      });
      this.academic_specialist_data = {
        id: null,
        name: '',
      }
      this.goods = null
    }
  }
  /**
   * 医院选择回调
   * @param {any} items 当前选择的值
   */
  hospitalChange(items: any[]): void {
    this.hospitalDeptListConfig.params.hospital_id = items[0].id;
    if (items[0].level_id) {
      this.validateForm.patchValue({
        level_id: items[0].level_id,
      })
    }

  }
  //是否领料回调
  pickingChange(value): void {
    if (value === 1) {
      this.validateForm.get('apply_material_reason').setValidators([Validators.required]);
    } else {
      this.validateForm.get('apply_material_reason').clearValidators();
    }
    this.validateForm.get('apply_material_reason').updateValueAndValidity();
  }

  cancel(type): void {
    this.submitForm(this.validateForm.value, type);
    this.loadingBtn = true;
  }

  confirm(type): void {
    if (type == 'OA' && this.validateForm.value.is_apply_material == 1 && this.validateForm.value.apply.length <= 0) {
      this._message.info('此会议需领料，请在会议详情添加领料详情！');
      return
    }
    this.submitForm(this.validateForm.value, type);
    this.loadingBtn = true;
  }
  /**
   * 提交表单
   */
  submitForm(value: HospitalCollaborativeForm, type) {
    let formData = cloneDeep(value);
    delete formData.apply
    formData.hospital_department = [...formData.hospital_department].toString();
    formData.goods_ids = [...formData.goods_ids].toString();
    if (formData.is_apply_material == 0) {
      formData.apply_material_reason = null
    }
    if (this.record.id > 0) {
      formData.is_submit_oa = type == 'draft' ? 0 : 1
      this._hospitalService
        .editHospitalCollaborativeVisit(this.record.id, formData)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });

    } else {
      formData.is_submit_oa = type == 'draft' ? 0 : 1
      this._hospitalService
        .addHospitalCollaborativeVisit(formData)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });

    }
  }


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
