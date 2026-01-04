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
  selector: 'app-sg-recognition-transfer-sg-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionTransferSgEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  sys_company_id: any
  type: string
  selectedFirstRows: any
  ids: []
  validateForm: FormGroup;
  i: any;
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'];
  /** 打款人 */
  payer_List_to: any
  payerListConfig: selectModal = payerListConfig({
    params: {},
  });
  /**单位 */
  deliveryCompanyDataTo: any
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 业务员 */
  operatorDataTo: any;
  operatorConfig: selectModal = ufCustomerConfig({});
  /** 区域经理 */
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
      ids: [null, [Validators.required]],
      type: [null, [Validators.required]],
      sys_company_id: [null, [Validators.required]],
      region: [null],//代理区域
      skxtype_to: [null, [Validators.required]],
      payer_id_to: [null, [Validators.required]],
      operator_id_to: [null],
      delivery_company_id_to: [null],
      manager_id_to: [null, [Validators.required]],
      dept_id_to: [{ value: null, disabled: true }],
      memo: [null],
    });
  }

  ngOnInit(): void {
    this.payerListConfig.params = {
      sys_company_id: this.sys_company_id
    };
    this.userConfig.params = {
      sys_company_id: this.sys_company_id
    };
    this.validateForm.patchValue({
      type: this.type,
      sys_company_id: this.sys_company_id,
      ids: this.ids,
      payer_id_to: this.selectedFirstRows.payment.payer_id
    });
    this.payer_List_to = this.selectedFirstRows.payment.payer
    // 区域经理赋值
    this.validateForm.patchValue({
      manager_id_to: this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sys_company_id] ? this.settingsService.user.uf_managers[this.sys_company_id].manager_id : null,
    });
    this.userDataTo = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sys_company_id] ? this.settingsService.user.uf_managers[this.sys_company_id].manager : null;
  }
  /**转入优化类型 */
  getSkxtypeTo(data) {
    let list = []
    data.forEach(ele => {
      if (this.type === 'sg_rk') {
        if (ele.value === 1 || ele.value === 2 || ele.value === 4) {
          list.push(ele)
        }
      } else {
        if (ele.value === 1 || ele.value === 2) {
          list.push(ele)
        }
      }

    });
    return list
  }

  //区域经理回调
  managerChange(data: any): void {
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

  //款项类型回调
  changeSkxtypeTo(value) {
    if (this.sys_company_id === 32 && value === 2) {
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
    this._sgRecognitionService.addManySgZk(value).subscribe((res) => {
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
