import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { SFSchemaEnumType } from '@delon/form';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-apply-bgz-edit',
  templateUrl: './edit.component.html',
})
export class SettlementApplyBgzEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;
  /** 部门 */
  depts: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');

  constructor(
    private _injector: Injector,
    private fb: FormBuilder,
    private modal: NzModalRef,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [ null, [ Validators.required ] ], // 所属公司
      dept_id: [ null, [ Validators.required ] ], // 部门
      time: [ null, [ Validators.required ] ], // 年月
      support_fee: [ 0 ], // 费用支持
      support_fee_remark: [ null ], // 费用支持备注
      uncollected_money: [ 0 ], // 扣除发货未回款
      uncollected_money_remark: [ null ], // 扣除发货未回款备注
      commission: [ 0 ], // 应扣除提成
      commission_remark: [ null ], // 应扣除提成备注
      deduct_point: [ 2 ], // 承兑扣点
      other_fee: [ 0 ], // 其他
      other_fee_remark: [ null ], // 其他备注
      remark: [ null ], // 其他备注
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.view(this.record.id).subscribe((res) => {
        let data = this.i = res.data;
        if(res.code === 0) {
          this.validateForm.patchValue({
            sys_company_id: data.sys_company.id,
            dept_id: data.dept_id,
            time: `${data.year}-${data.month}`,
            support_fee: data.support_fee,
            support_fee_remark: data.support_fee_remark,
            uncollected_money: data.uncollected_money,
            uncollected_money_remark: data.uncollected_money_remark,
            commission: data.commission,
            commission_remark: data.commission_remark,
            deduct_point: data.deduct_point * 100,
            other_fee: data.other_fee,
            other_fee_remark: data.other_fee_remark,
            remark: data.remark,
          });
        }
      });
    } else {
      this.validateForm.patchValue({
        dept_id: this.deepGet(this.settingsService.user, 'dept_id'),
        time: new Date(),
      });
    }
  }

  /** 表单提交 */
  submitForm(value: any) {
    this.dateFormat(value, 'time', 'YYYY-MM');
    value.deduct_point = value.deduct_point * 0.01;
    // 格式化日期
    if(this.record.id > 0) {
      this._settlementApplyBgzService.edit(this.record.id, value).subscribe((res) => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementApplyBgzService.add(value).subscribe((res) => {
        if(res.code === 0) {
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

  close() {
    this.modal.destroy();
  }
}
