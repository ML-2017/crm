import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { HonorcheckService } from '../../../../service/honorcheck.service';
import { HonorcheckitemBatchForm } from '../../../../interface/from.interface';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ufUserConfig, ufCustomerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-recognition-honorcheckitem-edit-batch',
  templateUrl: './edit-batch.component.html',
})
export class RecognitionHonorcheckitemEditBatchComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  isCommon: Boolean
  cd_payment_ids: number[];
  /** 所属公司 */
  sysCompany: any;
  /** 禁用(防止连续回车导致重复提交问题) */
  disabled: boolean;
  /** 当前选择部门 */
  dept: any = null;
  /** 当前选择区域经理 */
  user: any = null;
  /** 部门数据 */
  deptData: any;
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 区域经理数据 */
  userData: any;
  /** 业务员数据 */
  operatorData: any;
  /** 款项类型数据 */
  ckxtypeData: any[] = this.cacheService.getNone('ddl')['HONOR_CHECK.CKXTYPE'];
  /** 借支类型数据 */
  cjztypeData: any[] = this.cacheService.getNone('ddl')['HONOR_CHECK.CJZTYPE'];
  /** 还借支 */
  isCjztype: boolean = false;
  /** 表单验证 */
  validateForm: FormGroup;
  /** 区域经理 */
  ufUserConfig: selectModal = ufUserConfig({});
  /** 业务员 */
  operatorConfig: selectModal = ufCustomerConfig({});

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fb: FormBuilder,
    private _honorcheckService: HonorcheckService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      cd_payment_ids: [null, [Validators.required]],
      dept_id: [null, [Validators.required]],
      manager_id: [null, [Validators.required]],
      operator_id: [null, [Validators.required]],
      ckxtype: [1, [Validators.required]],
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
        cd_payment_ids: this.cd_payment_ids,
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
      this.userData = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sysCompany.id] ? this.settingsService.user.uf_managers[this.sysCompany.id].manager : null,
        this.validateForm.patchValue({
          cd_payment_ids: this.cd_payment_ids,
          dept_id: this.deepGet(this.settingsService.user, 'dept_id'),
          manager_id: this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[this.sysCompany.id] ? this.settingsService.user.uf_managers[this.sysCompany.id].manager_id : null,
        });
    }
  }

  /** 款项ID */
  get cdPaymentIds(): string {
    return this.cd_payment_ids.join(',');
  }

  /**
   * 保存
   * @param {HonorcheckitemBatchForm} value
   */
  submitForm($event, value: HonorcheckitemBatchForm) {
    $event.preventDefault();
    this.disabled = true;
    const params: HonorcheckitemBatchForm = {
      sys_company_id: this.sysCompany.id,
      cd_payment_ids: this.cd_payment_ids,
      dept_id: value.dept_id,
      manager_id: value.manager_id,
      operator_id: value.operator_id,
      ckxtype: value.ckxtype,
      cjztype: this.isCjztype ? value.cjztype : null,
      tg_bond_money: value.tg_bond_money,
    };
    this._honorcheckService.batchAddCdDtl(params).subscribe(res => {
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
   * 区域经理选择回调
   * @param {any} data 当前选择的数据
   */
  userChange(data: any): void {
    this.user = data;
  }

  /**
   * 选择款项类型变化回调
   * @param {number} value
   */
  ckxtypeChange(value: number): void {
    if (value === 3) {
      this.isCjztype = true;
      this.validateForm.get('cjztype').setValidators([Validators.required]);
    } else {
      this.isCjztype = false;
      this.validateForm.get('cjztype').clearValidators();
    }
    this.validateForm.get('cjztype').updateValueAndValidity();
  }

  close() {
    this.modal.destroy();
  }
}
