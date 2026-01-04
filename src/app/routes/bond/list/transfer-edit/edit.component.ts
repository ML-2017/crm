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

@Component({
  selector: 'app-bond-transfer-edit',
  templateUrl: './edit.component.html',
})
export class BondTransferEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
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
  userConfig: selectModal = ufUserConfig({});
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {},
  };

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
      region: [null],//代理区域
      skxtype_to: [null, [Validators.required]],
      payer_id_to: [null, [Validators.required]],
      operator_id_to: [null],
      payer_id_from: [null, [Validators.required]],
      delivery_company_id_from: [null],
      delivery_company_id_to: [null],
      manager_id_to: [null, [Validators.required]],
      dept_id_to: [{ value: null, disabled: true }],
      is_tg: [null, [Validators.required]],
      amount: [null, [Validators.required]],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.payerListConfig.params['sys_company_id'] = this.record.sys_company_id;
      this.validateForm.patchValue({
        sys_company_id: this.record.sys_company_id,
        is_tg: this.record.id,
        manager_id_to: this.settingsService.user.uf_managers ? this.settingsService.user.uf_managers[this.record.sys_company_id].manager_id : null,
        dept_id_to: this.settingsService.user.dept_id
      });
      this.record.money = Number(this.record.money)
      this.userDataTo = this.settingsService.user.uf_managers ? this.settingsService.user.uf_managers[this.record.sys_company_id].manager : null;
    }
  }
  /**判断付款金额是否大于0并且小于等于可用金额 */
  isAmountValid(): boolean {
    let formData = this.validateForm.getRawValue();
    return formData.amount > 0 && formData.amount <= this.record.can_refund_fee;
  }
  /**转入优化类型 */
  getSkxtypeTo(data) {
    let list = []
    data.forEach(ele => {
      if (ele.value === 1 || ele.value === 2) {
        list.push(ele)
      }
    });
    return list
  }
  //区域经理选择回调
  saleManagerChange(value) {
    if (value[0].department) {
      this.validateForm.patchValue({
        dept_id_to: value[0].department.id
      });
    } else {
      this._sgRecognitionService.getDept({ manager_id: value[0].id }).subscribe((res) => {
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
  //款项类型回调
  changeSkxtypeTo(value) {
    if (this.record.sys_company_id === 32 && value === 2) {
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

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    this._sgRecognitionService.addZkApply(value).subscribe((res) => {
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
