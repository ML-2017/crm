import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { SFSchemaEnumType } from '@delon/form';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { PaymentDhDtlBatchForm } from '../../../../interface/from.interface';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ufUserConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-recognition-paymentconfirmitem-edit-batch',
  templateUrl: './edit-batch.component.html',
})
export class RecognitionPaymentconfirmitemEditBatchComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  isCommon: Boolean
  dh_payment_autoids: number[];
  /** 所属公司 */
  sysCompany: any;
  /** 禁用(防止连续回车导致重复提交问题) */
  disabled: boolean;
  /** 当前选择部门 */
  dept: any = null;
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 当前选择区域经理 */
  user: any = null;
  /** 区域经理 */
  ufUserConfig: selectModal = ufUserConfig({});
  /** 业务员 */
  operatorConfig: selectModal = ufCustomerConfig({});
  /** 当前选择业务员 */
  cperson: any = null;
  /** 部门数据 */
  deptData: any;
  /** 区域经理数据 */
  userData: any;
  /** 业务员数据 */
  operatorData: any;
  /** 款项类型数据 */
  ckxtypeData: any[] = this.selectDataTransform(this.cacheService.getNone('dh_payment_dtl_type_ddl')['kx_type']);
  /** 借支类型数据 */
  cjztypeData: any[] = this.selectDataTransform(this.cacheService.getNone('dh_payment_dtl_type_ddl')['jz_type']);
  /** 还借支 */
  isCjztype: boolean = false;
  /** 表单验证 */
  validateForm: FormGroup;

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fb: FormBuilder,
    private _paymentConfirmService: PaymentConfirmService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      dh_payment_ids: [null, [Validators.required]],
      dept_id: [null, [Validators.required]],
      manager_id: [null, [Validators.required]],
      operator_id: [null, [Validators.required]],
      ckxtype: ['货款', [Validators.required]],
      cjztype: [null],
      tg_bond_money: [0],
    });
  }

  ngOnInit(): void {
    const defaultData: any = this.cacheService.getNone('rk_default');
    if (this.isCommon) {
      this.operatorData = { id: defaultData.operator.operator_id, name: defaultData.operator.operator_name };
      this.userData = { id: defaultData.manager[this.sysCompany.id].manager_id, name: defaultData.manager[this.sysCompany.id].manager_name };
      this.validateForm.patchValue({
        dh_payment_ids: this.dh_payment_autoids,
        dept_id: Number(defaultData.dept.dept_id),
        operator_id: Number(defaultData.operator.operator_id),
        manager_id: Number(defaultData.manager[this.sysCompany.id].manager_id),
      });
    } else {
      this.ufUserConfig.params = {
        sys_company_id: this.sysCompany.id,
      };
      this.operatorConfig.params = {
        sys_company_id: this.sysCompany.id,
      };
      this.userData = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sysCompany.id] ? this.settingsService.user.uf_managers[this.sysCompany.id].manager : null;
      this.validateForm.patchValue({
        dh_payment_ids: this.dh_payment_autoids,
        dept_id: this.deepGet(this.settingsService.user, 'dept_id'),
        manager_id: this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sysCompany.id] ? this.settingsService.user.uf_managers[this.sysCompany.id].manager_id : null,
      });
    }
  }

  /** 款项ID */
  get dhPaymentIds(): string {
    return this.dh_payment_autoids.join(',');
  }

  /**
   * 区域经理选择回调
   * @param {any} data 当前选择的数据
   */
  userChange(data: any): void {
    this.user = data;
  }

  /**
   * 保存
   * @param {PaymentDhDtlBatchForm} value
   */
  submitForm($event, value: PaymentDhDtlBatchForm) {
    $event.preventDefault();
    this.disabled = true;
    const params: PaymentDhDtlBatchForm = {
      sys_company_id: this.sysCompany.id,
      dh_payment_ids: this.dh_payment_autoids,
      dept_id: value.dept_id,
      manager_id: value.manager_id,
      operator_id: value.operator_id,
      ckxtype: 1,
      cjztype: this.isCjztype ? value.cjztype : null,
      tg_bond_money: value.tg_bond_money,
    };
    this._paymentConfirmService.batchAddDhDtl(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
      setTimeout(() => {
        this.disabled = false;
      }, 800);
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
   * 选择款项类型变化回调
   * @param {string} value
   */
  ckxtypeChange(value: string): void {
    if (value === '还借支') {
      this.isCjztype = true;
      this.validateForm.get('cjztype').setValidators([Validators.required]);
    } else {
      this.isCjztype = false;
      this.validateForm.get('cjztype').clearValidators();
    }
    this.validateForm.get('cjztype').updateValueAndValidity();
  }

  /**
   * select 数据转换
   * @param {any[]} items
   */
  selectDataTransform(items: any[]): SFSchemaEnumType[] {
    const keys = Object.keys(items);
    return keys.map((m) => {
      return { label: m, value: items[m] };
    });
  }

  close() {
    this.modal.destroy();
  }
}
