import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first } from 'lodash';
import { SFSchemaEnumType } from '@delon/form';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import {  promoterConfig, provinceConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-settlement-apply-edit',
  templateUrl: './edit.component.html',
})
export class SettlementJcApplyListEditComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  have_dtls: number
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 发货方式选择项 */
  fhTypeData: any[] = this.cacheService.getNone('ddl')['CENTRALIZED_PROCUREMENT.FH_TYPE'];
  /** 费用形式选择项 */
  fyTypeData: any[] = this.cacheService.getNone('ddl')['CENTRALIZED_PROCUREMENT.FY_TYPE'];
  /** js方式 */
  jsTypeData: any[] = this.cacheService.getNone('ddl')['CENTRALIZED_PROCUREMENT.JS_TYPE'];
  /** 省份 */
  provinceData: any;
  /** 省份配置 */
  provinceConfig: selectModal = provinceConfig({});
  /** 推广人 */
  promoter: any
  /** 推广人选择 */
  promoterConfig: selectModal = promoterConfig({ params: { is_js: 1, show_disabled: true, favor: 1 } });
  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      apply_date: [null, [Validators.required]],
      js_type: [null, [Validators.required]],
      province_id: [null, [Validators.required]],
      promoter_id: [null, [Validators.required]],
      is_bond: [null, [Validators.required]],
      fh_type: [null, [Validators.required]],
      fh_kd: [null, [Validators.required]],
      fy_type: [null, [Validators.required]],
      fy_kd: [null, [Validators.required]],
      js_rat: [1, [Validators.required]],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementJcService.settlementView(this.record.id).subscribe((res) => {
        const data = this.i = res.data;
        if (res.code === 0) {
          this.provinceData = data.province;
          this.promoter = data.promoter;
          this.validateForm.patchValue({
            sys_company_id: data.sys_company_id,
            apply_date: data.apply_date,
            js_type: data.js_type,
            province_id: data.province_id,
            promoter_id: data.promoter_id,
            is_bond: data.is_bond,
            fh_type: data.fh_type,
            fh_kd: data.fh_kd,
            fy_type: data.fy_type,
            fy_kd: data.fy_kd,
            js_rat: data.js_rat,
            memo: data.memo,
          });
        }
      });
    } else {
      if (this.promoter) {
        this.validateForm.patchValue({
          promoter_id: this.promoter.id
        });
      }
    }
  }

  // jsType
  /**
 * js类型值变化回调
 * @param {number|number[]} value
 */
  jsType(value): void {
    if (value == 2) {
      this.validateForm.get('js_rat').setValidators([Validators.required]);
      this.validateForm.patchValue({
        js_rat: 1
      });
    } else {
      this.validateForm.get('js_rat').clearValidators();
      this.validateForm.patchValue({
        js_rat: 1
      });
    }
    this.validateForm.get('js_rat').updateValueAndValidity();
  }

  /** 发货方式下拉框选项变化 */
  fhType(value): void {
    const kd = first(this.fhTypeData.filter(v => v.value == value));
    this.validateForm.get('fh_kd').setValue(kd.extra_value);
  }

  /** 费用形式下拉框选项变化 */
  fyType(value): void {
    const kd = first(this.fyTypeData.filter(v => v.value == value));
    this.validateForm.get('fy_kd').setValue(kd.extra_value);
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      this._settlementJcService.settlemenEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementJcService.settlementAdd(value).subscribe((res) => {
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

  /** 关闭模态框回调 */
  close(e: MouseEvent) {
    e.preventDefault();
    this.modal.destroy();
  }
}
