import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { payerListConfig, companyConfig, ufCustomerConfig, ufUserConfig } from '../../../../selects/index.select';
import { first } from 'lodash';
@Component({
  selector: 'app-sg-recognition-transfer-apply-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionTransferApplyEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  isDisabled = false
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'];
  /** 打款人 */
  payer_List_form: any
  payer_List_to: any
  payerListConfig: selectModal = payerListConfig({
    params: {},
  });
  /**单位 */
  deliveryCompanyDataForm: any
  deliveryCompanyDataTo: any
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 业务员 */
  operatorDataForm: any;
  operatorDataTo: any;
  operatorConfig: selectModal = ufCustomerConfig({});
  /** 区域经理 */
  userDataForm: any;
  userDataTo: any;
  userConfig: selectModal = ufUserConfig({ params: {} });
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {},
  };
  /**
 * 计算发货数量列总和
 * @returns {number}
 */
  get gstSkxtypeData(): any {
    let list = this.skxtypeData
    list.forEach(ele => {
      if (ele.value === 2) {
        ele.nzDisabled = true
      } else {
        ele.nzDisabled = false
      }
    });
    return list
  }
  constructor(
    private modal: NzModalRef,
    private _sgRecognitionService: SgRecognitionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],//所属公司
      apply_at: [format(new Date(), 'YYYY-MM-DD'), [Validators.required]],//申请日期
      region: [null],//代理区域
      skxtype_from: [null, [Validators.required]],
      skxtype_to: [null, [Validators.required]],
      payer_id_from: [null, [Validators.required]],
      payer_id_to: [null, [Validators.required]],
      operator_id_from: [null],
      operator_id_to: [null],
      delivery_company_id_from: [null],
      delivery_company_id_to: [null],
      manager_id_from: [null, [Validators.required]],
      manager_id_to: [null, [Validators.required]],
      dept_id_from: [{ value: null, disabled: true }],
      dept_id_to: [{ value: null, disabled: true }],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._sgRecognitionService.getZkApply(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.payerListConfig.params['sys_company_id'] = data.sys_company_id;
          this.userConfig.params['sys_company_id'] = data.sys_company_id;
          this.getSkxtypeTo(data.skxtype_from, this.skxtypeData)
          // 1 市场保证金  2 推广保证金 3 待查款
          if ((data.dtls_count > 0 && (data.skxtype_from == 1 || data.skxtype_from == 3)) || data.skxtype_from == 2) {
            this.isDisabled = true
          }
          this.validateForm.patchValue({
            sys_company_id: data.sys_company_id,
            apply_at: data.apply_at,
            region: data.region,
            skxtype_from: data.skxtype_from,
            skxtype_to: data.skxtype_to,
            payer_id_from: data.payer_id_from,
            payer_id_to: data.payer_id_to,
            operator_id_from: data.operator_id_from,
            operator_id_to: data.operator_id_to,
            delivery_company_id_from: data.delivery_company_id_from,
            delivery_company_id_to: data.delivery_company_id_to,
            manager_id_from: data.manager_id_from,
            manager_id_to: data.manager_id_to,
            dept_id_from: data.dept_id_from,
            dept_id_to: data.dept_id_to,
            memo: data.memo
          });
          this.payer_List_form = data.payer_from
          this.payer_List_to = data.payer_to
          this.deliveryCompanyDataForm = data.company_from
          this.deliveryCompanyDataTo = data.company_to
          this.operatorDataForm = data.operator_from
          this.operatorDataTo = data.operator_to
          this.userDataForm = data.manager_from
          this.userDataTo = data.manager_to
          this.i = res.data;
        }
      });
    }
  }
  /**转出优化类型 */
  getSkxtypeForm(data) {
    let list = []
    data.forEach(ele => {
      if (ele.value === 1 || ele.value === 3) {
        list.push(ele)
      }
    });
    return list
  }
  /**转入优化类型 */
  getSkxtypeTo(type, data) {
    let list = []
    data.forEach(ele => {
      if (ele.value === 1 || ele.value === 2) {
        list.push(ele)
      }
    });
    return list
  }


  /**
 * 转出打款人人回调
 * @param {any} items 当前选择值
 */
  payerFromChange(items: any): void {
    const payerFrom = first(items);
    this.validateForm.patchValue({
      payer_id_to: payerFrom.id,
    });
    this.payer_List_to = payerFrom
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    value.apply_at = format(value.apply_at, 'YYYY-MM-DD')
    if (this.record.id > 0) {
      this._sgRecognitionService.editZkApply(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._sgRecognitionService.addZkApply(value).subscribe((res) => {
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

  //所属公司回调
  sysCompanyChange(value) {
    this.payerListConfig.params['sys_company_id'] = value;
    this.userConfig.params['sys_company_id'] = value;
    this.validateForm.patchValue({
      payer_id_from: null,
      payer_id_to: null,
    });
    this.payer_List_form = []
    this.payer_List_to = []
    if (value === 32 && this.validateForm.value.skxtype_to === 2) {
      this.validateForm.get('delivery_company_id_to').setValidators([Validators.required]);
    } else {
      this.validateForm.get('delivery_company_id_to').clearValidators();
    }
    this.validateForm.get('delivery_company_id_to').updateValueAndValidity();
    // 区域经理赋值
    this.validateForm.patchValue({
      manager_id_from: this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[value] ? this.settingsService.user.uf_managers[value].manager_id : null,
      manager_id_to: this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[value] ? this.settingsService.user.uf_managers[value].manager_id : null,
    });
    this.userDataForm = this.userDataTo = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[value] ? this.settingsService.user.uf_managers[value].manager : null;
    if (this.settingsService.user.uf_managers && !this.settingsService.user.uf_managers[value]) {
      this.validateForm.patchValue({
        dept_id_from: null,
        dept_id_to: null
      });
    }
  }

  //款项类型回调
  changeSkxtypeTo(value) {
    if (this.validateForm.value.sys_company_id === 32 && value === 2) {
      this.validateForm.get('delivery_company_id_to').setValidators([Validators.required]);
    } else {
      this.validateForm.get('delivery_company_id_to').clearValidators();
    }
    if (value === 2) {
      this.validateForm.get('operator_id_to').setValidators([Validators.required]);
    } else {
      this.validateForm.get('operator_id_to').clearValidators();
    }
    this.validateForm.get('delivery_company_id_to').updateValueAndValidity();
    this.validateForm.get('operator_id_to').updateValueAndValidity();
  }

  //转出区域经理回调
  managerFromChange(data: any): void {
    this._sgRecognitionService.getDept({ manager_id: data[0].id }).subscribe((res) => {
      if (res.code === 0) {
        if (res.data.length > 0) {
          this.validateForm.patchValue({
            dept_id_from: res.data[0].id
          });
        }
      }
    });
  }
  //转入区域经理回调
  managerToChange(data: any): void {
    this._sgRecognitionService.getDept({ manager_id: data[0].id }).subscribe((res) => {
      if (res.code === 0) {
        if (res.data.length > 0) {
          this.validateForm.patchValue({
            dept_id_to: res.data[0].id
          });
        }
      }
    });
  }
}
