import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { HonorcheckService } from '../../../../service/honorcheck.service';
import { HonorcheckitemForm } from '../../../../interface/from.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ufUserConfig, ufCustomerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-recognition-honorcheckitem-edit',
  templateUrl: './edit.component.html',
})
export class RecognitionHonorcheckitemEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  cd_payment_id: number;
  rowData: any;
  /** 禁用(防止连续回车导致重复提交问题) */
  disabled: boolean;
  /** 当前选择区域经理 */
  user: any = null;
  /** 当前选择发货号 */
  jzd: any = null;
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
  userConfig: selectModal = ufUserConfig({});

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
      dept_id: [null, [Validators.required]],
      manager_id: [null, [Validators.required]],
      operator_id: [null, [Validators.required]],
      ckxtype: [null, [Validators.required]],
      cjztype: [null],
      iqrmoney: [null, [Validators.required]],
      tg_bond_money: [0],
      memo: [null],
    });
  }

  ngOnInit(): void {
    const sysCompanyId = this.record.sys_company_id || this.rowData.sys_company_id;
    this.userConfig.params = this.operatorConfig.params = {
      sys_company_id: sysCompanyId,
    };
    if (this.record.id > 0) {
      this._honorcheckService.viewCdDtl(this.record.id).subscribe((res) => {
        const data = res.data;
        this.i = res.data;
        if (res.code === 0) {
          this.userData = data.manager;
          this.operatorData = data.operator;
          this.validateForm.patchValue({
            sys_company_id: sysCompanyId,
            dept_id: data.dept_id,
            manager_id: data.manager_id,
            operator_id: data.operator_id,
            ckxtype: data.ckxtype,
            cjztype: data.cjztype,
            iqrmoney: data.iqrmoney,
            tg_bond_money: data.tg_bond_money,
            memo: data.memo,
          });
          this.isCjztype = this.validateForm.get('ckxtype').value === 3 ? true : false;
        }
      });
    } else {
      let managers = this.settingsService.user.uf_managers &&
        this.settingsService.user.uf_managers[sysCompanyId] &&
        this.settingsService.user.uf_managers[sysCompanyId].manager ?
        this.settingsService.user.uf_managers[sysCompanyId].manager : {};
      if (this.rowData.sys_company_id != 1 || this.rowData.sys_company_id != 32 || this.rowData.sys_company_id != 35) {
        if (this.rowData.sys_company.type === 2 && Object.keys(managers).length === 0) {
          managers = this.settingsService.user.uf_managers[1] &&
            this.settingsService.user.uf_managers[1].manager ?
            this.settingsService.user.uf_managers[1].manager : {};
        }
      }

      this.userData = managers;
      this.validateForm.patchValue({
        iqrmoney: this.rowData.ye_money,
        dept_id: this.deepGet(this.settingsService.user, 'dept_id'),
        manager_id: this.deepGet(this.userData, 'id')
      });
    }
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
    this.validateForm.patchValue({ cjztype: null });
    // 手动验证
    switch (value) {
      case 2:
        this.isCjztype = false;
        this.validateForm.get('cjztype').clearValidators();
        this.validateForm.get('memo').setValidators([Validators.required]);
        break;
      case 3:
        this.isCjztype = true;
        this.validateForm.get('memo').clearValidators();
        this.validateForm.get('cjztype').setValidators([Validators.required]);
        break;
      default:
        this.isCjztype = false;
        // this.validateForm.patchValue({ iqrmoney: this.record.ye_money || this.rowData.ye_money });
        this.validateForm.get('cjztype').clearValidators();
        this.validateForm.get('memo').clearValidators();
        break;
    }
    this.validateForm.get('cjztype').updateValueAndValidity();
    this.validateForm.get('memo').updateValueAndValidity();
  }

  /** 手动验证借支类别 */
  // cjztypeAsyncValidator = (control: FormControl): { [key: string]: boolean } => {
  //   if(!control.value && this.isCjztype) {
  //     return { required: true };
  //   }
  //   return {};
  // };

  /** 手动验证借支单号 */
  // jzdAsyncValidator = (control: FormControl): { [key: string]: boolean } => {
  //   if(!control.value && this.deepGet(this.validateForm, 'value.ckxtype') == 3) {
  //     return { required: true };
  //   }
  //   return {};
  // };

  /** 手动验证备注 */
  // memoAsyncValidator = (control: FormControl): { [key: string]: boolean } => {
  //   if(!control.value && this.deepGet(this.validateForm, 'value.ckxtype') != 2) {
  //     return { required: true };
  //   }
  //   return {};
  // };

  /**
   * 保存
   * @param {HonorcheckitemForm} value
   */
  submitForm($event, value: HonorcheckitemForm) {
    $event.preventDefault();
    this.disabled = true;
    const params: HonorcheckitemForm = {
      sys_company_id: this.deepGet(this.record, 'sys_company_id') || this.deepGet(this.rowData, 'sys_company_id'),
      cd_payment_id: this.cd_payment_id,
      dept_id: value.dept_id,
      manager_id: value.manager_id,
      operator_id: value.operator_id,
      ckxtype: value.ckxtype,
      cjztype: this.isCjztype ? value.cjztype : null,
      iqrmoney: value.iqrmoney,
      tg_bond_money: value.tg_bond_money,
      memo: value.memo,
    };
    if (this.record.id > 0) {
      this._honorcheckService.editDhDtl(this.record.id, params).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
        setTimeout(() => {
          this.disabled = false;
        }, 800);
      });
    } else {
      this._honorcheckService.addCdDtl(params).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
        setTimeout(() => {
          this.disabled = false;
        }, 800);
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
    if (field === 'operator') {
      this.validateForm.patchValue({ jzd_id: null });
    }
  }

  close() {
    this.modal.destroy();
  }
}
