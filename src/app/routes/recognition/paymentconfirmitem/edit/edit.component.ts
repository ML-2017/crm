import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { SFSchemaEnumType } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first, assign } from 'lodash';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { PaymentDhDtlForm } from '../../../../interface/from.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ufUserConfig, ufCustomerConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-recognition-paymentconfirm-edit',
  templateUrl: './edit.component.html',
})
export class RecognitionPaymentconfirmlistEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  dh_payment_autoid: number;
  rowData: any;
  /** 禁用(防止连续回车导致重复提交问题) */
  disabled: boolean;
  /** 当前选择部门 */
  dept: any = null;
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 当前选择区域经理 */
  user: any = null;
  /** 当前选择发货号 */
  jzd: any = null;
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

  /** 区域经理 */
  userConfig: selectModal = ufUserConfig({});

  /** 业务员 */
  operatorConfig: selectModal = ufCustomerConfig({});

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fb: FormBuilder,
    private _paymentConfirmService: PaymentConfirmService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      operator_id: [null, [Validators.required]],
      manager_id: [null, [Validators.required]],
      dept_id: [null, [Validators.required]],
      ckxtype: [null, [Validators.required]],
      cjztype: [null],
      iqrmoney: [null, [Validators.required]],
      tg_bond_money: [0],
      jzd_id: [null],
      memo: [null],
    });
  }

  ngOnInit(): void {
    const sysCompanyId: number = this.record.sys_company_id || this.rowData.sys_company_id;
    this.userConfig.params = this.operatorConfig.params = {
      sys_company_id: sysCompanyId,
    };
    if (this.record.id > 0) {
      this._paymentConfirmService.viewDhDtl(this.record.id, sysCompanyId).subscribe((res) => {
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
            ckxtype: data.ckxtype_name,
            cjztype: data.cjztype_name,
            iqrmoney: data.iqrmoney,
            tg_bond_money: data.tg_bond_money,
            memo: data.memo,
          });
          this.isCjztype = this.validateForm.get('ckxtype').value === '还借支' ? true : false;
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
   * @param {string} value
   */
  ckxtypeChange(value: string): void {
    this.validateForm.patchValue({ cjztype: null });
    // 手动验证
    switch (value) {
      case '保证金':
        this.isCjztype = false;
        this.validateForm.get('cjztype').clearValidators();
        this.validateForm.get('memo').setValidators([Validators.required]);
        break;
      case '还借支':
        this.isCjztype = true;
        this.validateForm.get('memo').clearValidators();
        this.validateForm.get('cjztype').setValidators([Validators.required]);
        break;
      default:
        this.isCjztype = false;
        // this.validateForm.patchValue({ iqrmoney: this.record.iqrmoney || this.rowData.qr_money });
        this.validateForm.get('cjztype').clearValidators();
        this.validateForm.get('memo').clearValidators();
        break;
    }
    this.validateForm.get('cjztype').updateValueAndValidity();
    this.validateForm.get('memo').updateValueAndValidity();
  }

  /**
   * 保存
   * @param {PaymentDhDtlForm} value
   */
  submitForm($event, value: PaymentDhDtlForm) {
    $event.preventDefault();
    this.disabled = true;
    const params: PaymentDhDtlForm = {
      sys_company_id: this.deepGet(this.record, 'sys_company_id') || this.deepGet(this.rowData, 'sys_company_id'),
      dh_payment_id: this.dh_payment_autoid,
      dept_id: value.dept_id,
      manager_id: value.manager_id,
      operator_id: value.operator_id,
      ckxtype: this.typeChange(value.ckxtype),
      cjztype: this.isCjztype ? value.cjztype === '部门担保借支' ? 1 : 2 : null,
      iqrmoney: value.iqrmoney,
      tg_bond_money: value.tg_bond_money,
      jzd_id: value.jzd_id,
      memo: value.memo,
    };
    if (this.record.id > 0) {
      this._paymentConfirmService.editDhDtl(this.record.id, params).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
        setTimeout(() => {
          this.disabled = false;
        }, 800);
      });
    } else {
      this._paymentConfirmService.addDhDtl(params).subscribe(res => {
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
    return keys.map((m) => {
      return { label: m, value: items[m] };
    });
  }
  // 款项类型转换
  typeChange(type: any) {
    switch (type) {
      case '货款':
        return 1
      case '保证金':
        return 2
      case '还借支':
        return 3
      case '其他费用':
        return 4
    }
  }
  close() {
    this.modal.destroy();
  }
}
