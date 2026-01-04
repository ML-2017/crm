import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { SFSchemaEnumType } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first, assign } from 'lodash';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { PaymentDhDtlForm } from '../../../../interface/from.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  ufUserConfig,
  ufCustomerConfig,
  payerListConfig,
  companyConfig,
} from '../../../../selects/index.select';

@Component({
  selector: 'app-sg-recognition-affirm-fund-edit-dtl',
  templateUrl: './edit-dtl.component.html',
})
export class SgRecognitionAffirmFundEditDtlmponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  rowData: any;
  sysCompanyId: any; //TWG 32 推广保证金 2
  /** 当前选择部门 */
  dept: any = null;
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService
    .getNone('ddl')
  ['SG.PAYMENT.QR.SKXTYPE'].slice(0, 2);
  /** TWG款项类型数据 */
  twgSkxtypeData: any[] = this.cacheService
    .getNone('ddl')
  ['SG.PAYMENT.QR.SKXTYPE'].slice(1, 2);
  /** 表单验证 */
  validateForm: FormGroup;
  /** 区域经理 */
  userData: any;
  userConfig: selectModal = ufUserConfig({});
  /** 业务员 */
  operatorData: any;
  operatorConfig: selectModal = ufCustomerConfig({});
  /**打款人 */
  payerData: any;
  payerListConfig: selectModal = payerListConfig({});
  /**公司 */
  deliveryCompanyData: any;
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fb: FormBuilder,
    private _sgRecognitionService: SgRecognitionService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      sg_payment_id: [null, [Validators.required]],
      dept_id: [null, [Validators.required]],
      manager_id: [null, [Validators.required]],
      skxtype: [null, [Validators.required]],
      payer_id: [null, [Validators.required]],
      delivery_company_id: [null],
      operator_id: [null],
      iqrmoney: [null, [Validators.required]],
      remark: [null],
    });
  }

  ngOnInit(): void {
    console.log(this.operatorConfig, this.userConfig);
    const sysCompanyId: number =
      this.record.sys_company_id || this.rowData.sys_company_id;
    this.sysCompanyId = sysCompanyId;
    this.userConfig.params = this.operatorConfig.params = {
      sys_company_id: sysCompanyId,
    };
    if (this.record.id > 0) {
      this._sgRecognitionService
        .viewPaymentDtl(this.record.id)
        .subscribe(res => {
          const data = res.data;
          this.i = res.data;
          if (res.code === 0) {
            this.payerData = data.payment.payer;
            this.userData = data.manager;
            this.deliveryCompanyData = data.company;
            this.operatorData = data.operator;
            this.validateForm.patchValue({
              sg_payment_id: data.sg_payment_id,
              dept_id: data.dept_id,
              manager_id: data.manager_id,
              skxtype: data.skxtype,
              payer_id: data.payment.payer_id,
              delivery_company_id: data.delivery_company_id,
              operator_id: data.operator_id,
              iqrmoney: data.iqrmoney,
              remark: data.remark,
            });
          }
        });
    } else {
      this.payerData = this.rowData.payer;
      this.userData = this.settingsService.user.uf_managers
        ? this.settingsService.user.uf_managers[sysCompanyId].manager
        : {};
      this.validateForm.patchValue({
        sg_payment_id: this.rowData.id,
        payer_id: this.rowData.payer_id,
        dept_id: this.deepGet(this.settingsService.user, 'dept_id'),
        manager_id: this.settingsService.user.uf_managers
          ? this.settingsService.user.uf_managers[sysCompanyId].manager_id
          : null,
        iqrmoney: this.rowData.ye_money,
      });
    }
  }

  /**
   * 选择款项类型变化回调
   */
  ckxtypeChange(value): void {
    this.validateForm.patchValue({ operator_id: null });
    if (value == 2 && this.sysCompanyId == 32) {
      this.validateForm
        .get('delivery_company_id')
        .setValidators([Validators.required]);
    } else {
      this.validateForm.get('delivery_company_id').clearValidators();
    }
    if (value == 2) {
      this.validateForm.get('operator_id').setValidators([Validators.required]);
    } else {
      this.validateForm.get('operator_id').clearValidators();
    }
    this.validateForm.get('delivery_company_id').updateValueAndValidity();
    this.validateForm.get('operator_id').updateValueAndValidity();
  }

  /**
   * 保存
   */
  submitForm(value) {
    let params = value;
    if (this.record.id > 0) {
      this._sgRecognitionService
        .editPaymentDtl(this.record.id, params)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._sgRecognitionService.addPaymentDtl(params).subscribe(res => {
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
   * 部门, 区域经理, 业务员清除时回调
   * @param {string} field 字段名
   */
  clear(field: string): void {
    if (field === 'cperson') {
      this.validateForm.patchValue({ jzd_id: null });
    }
  }

  /**
   * select 数据转换
   * @param {any[]} items
   */
  selectDataTransform(items: any[]): SFSchemaEnumType[] {
    const keys = Object.keys(items);
    return keys.map(m => {
      return { label: m, value: items[m] };
    });
  }
  // 款项类型转换
  typeChange(type: any) {
    switch (type) {
      case '货款':
        return 1;
      case '保证金':
        return 2;
      case '还借支':
        return 3;
      case '其他费用':
        return 4;
    }
  }
  close() {
    this.modal.destroy();
  }
}
