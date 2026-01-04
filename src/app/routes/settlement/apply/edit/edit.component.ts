import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first } from 'lodash';
import { SFSchemaEnumType } from '@delon/form';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SettleMentApplyFrom } from '../../../../interface/from.interface';
import { SelectTableColumn } from '../../../../interface/component/select-table.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { customerConfig, companyConfig, promoterConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-settlement-apply-edit',
  templateUrl: './edit.component.html',
})
export class SettlementApplyListEditComponent extends BaseForm implements OnInit {
  record: any = {};
  originIdShow: boolean;
  validateForm: FormGroup;
  i: any;
  /** 是否只编辑JS模块 */
  isEditJS: boolean = false;
  /** 细单数量 */
  dtl_count: number;
  /** 客户 */
  customer: any;
  /** 联系人 */
  contact: any;
  /** 配送公司 */
  company: any;
  /** 尾款余额 */
  restBalance: number = 0;
  /** 费用形式选择项 */
  fyTypeData: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'];
  /** 杂费扣除方式 */
  zdzfTypeData: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.ZDZF_TYPE'];
  /** 是否借支 */
  isJzOptions: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.LXJZ'];
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({ params: { favor: 1, formal: 1 } });

  /** 推广人 */
  contactConfig: selectModal = promoterConfig({ params: { disabled: 0, is_js: 1, show_disabled: true, favor: 1 } });

  /** 配送公司 */
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });

  customerColumn: SelectTableColumn[] = [
    { title: 'ID', index: 'id', type: 'radio' },
    { title: '名称', index: 'name' },
  ];

  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]], // 所属公司
      customer_id: [{ value: null, disabled: true }, [Validators.required]], // 开户人名
      promoter_id: [null, [Validators.required]], // 推广人
      delivery_company_id: [{ value: null, disabled: true }], // 配送公司

      is_jz: [null, [Validators.required]], // 是否借支
      jz_kd: [null, [Validators.required]], // 流向借支扣点

      fy_type: [null, [Validators.required]], // 费用形式
      fy_kd: [null, [Validators.required]], // 费用形式扣点

      zdzf_type: [3, [Validators.required]], // 杂费扣除方式
      zdzf_kd: [0, [Validators.required]], // 杂费扣点

      history_jsl_discount: [null], // 历史JSL票折

      fee_gl: [null], // 管理费
      bc_amount: [null], // 补充金额
      rest_history_total: [null], // 历史尾款
      payable_history_total: [null], // 可付历史尾款
      round_total: [null], // 结算金额取整
      // rest_ticket: [0, [Validators.required]], // 差异金额贴票

      pay_reason: [null], // 付款原因
      memo: [null], // 备注
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyService.view(this.record.id).subscribe((res) => {
        const data = this.i = res.data;
        this.dtl_count = res.dtl_count;
        this.setFormDisabledItems(
          this.validateForm,
          ['sys_company_id', 'customer_id', 'promoter_id', 'fh_type', 'delivery_company_id'],
          res.dtl_count
        );
        if (res.code === 0) {
          this.customer = data.customer;
          this.contact = data.promoter;
          this.company = data.company;
          this.validateForm.patchValue({
            sys_company_id: data.sys_company.id,
            customer_id: data.customer && data.customer.id,
            promoter_id: data.promoter && data.promoter.id,
            delivery_company_id: data.company && data.company.id,

            is_jz: data.is_jz,
            jz_kd: data.jz_kd,

            fy_type: data.fy_type,
            fy_kd: data.fy_kd,

            zdzf_type: data.zdzf_type,
            zdzf_kd: data.zdzf_kd,

            history_jsl_discount: data.history_jsl_discount,

            fee_gl: data.fee_gl,
            bc_amount: data.bc_amount,
            rest_history_total: data.rest_history_total,
            round_total: data.round_total,
            payable_history_total: data.payable_history_total,
            // rest_ticket: data.rest_ticket,

            pay_reason: data.pay_reason,
            memo: data.memo,
          });
          this.setSysCompanyID();
        }
      });
    } else {
      if (this.contact) {
        this.validateForm.patchValue({
          promoter_id: this.contact.id
        });
      }
    }
  }

  /**
   * 所属公司值变化回调
   * @param {number|number[]} value
   */
  sysCompanyChange(): void {
    this.setSysCompanyID();
    this.setFormDisabledItems(
      this.validateForm,
      ['customer_id', 'delivery_company_id'],
      !this.validateForm.value.sys_company_id
    );
    this.validateForm.patchValue({
      customer_id: null,
      delivery_company_id: null,
    });
  }

  /** 客户|商业公司查询参数 */
  setSysCompanyID() {
    this.customerConfig.params.sys_company_id = this.validateForm.value.sys_company_id;
    this.companyConfig.params.sys_company_id = this.validateForm.value.sys_company_id;
  }

  /** 流向借支下拉框选项变化 */
  lxjz(value): void {
    console.log(value);
    this.validateForm.get('jz_kd').setValue(value);
  }

  /** 费用形式下拉框选项变化 */
  fyType(value): void {
    const kd = first(this.fyTypeData.filter(v => v.value == value));
    this.validateForm.get('fy_kd').setValue(kd.extra_value);
    this.calcPayableHistoryTotal();
  }

  /** 杂费扣除方式 */
  zdzfType(value): void {
    const kd = first(this.zdzfTypeData.filter(v => v.value == value));
    this.validateForm.get('zdzf_kd').setValue(kd.extra_value);
    if (value == 3) {
      this.validateForm.patchValue({
        zdzf_kd: 0,
      });
    }
  }

  /** 推广人选择回调 */
  promoterChange(item): void {
    this.queryRestBalance(first(item).id);
  }

  /**
   * 查询尾款余额
   * @param {number} id 推广人ID
   */
  queryRestBalance(id: number): void {
    this._settlementApplyService.queryRestBalance({
      promoter_id: id, sys_company_id: this.deepGet(this.i, 'sys_company.id'),
      dept_id: this.deepGet(this.i, 'creator.dept_id')
    }).subscribe((res) => {
      if (res.code === 0) {
        this.restBalance = res.data.amount ? res.data.amount : 0;
      }
    });
  }

  /**
   * 计算可付历史尾款
   */
  calcPayableHistoryTotal(): void {
    const fy_kd = this.validateForm.value.fy_kd;
    const rest_history_total = this.validateForm.value.rest_history_total;
    // 判断 fy_kd 和 rest_history_total 是否存在
    if (fy_kd !== undefined && rest_history_total !== undefined) {
      // 计算可付历史尾款并四舍五入取整
      const payable_history_total = Math.round(rest_history_total * (1 - fy_kd / 100));
      this.validateForm.get('payable_history_total').setValue(payable_history_total);
    }
  }

  /**
   * 提交表单
   * @param {SettleMentApplyFrom} value
   */
  submitForm(value: SettleMentApplyFrom): void {
    if (this.record.id > 0) {
      this._settlementApplyService.edit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementApplyService.add(value).subscribe((res) => {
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
   * 退货标记
   * @param {string | number} value
   */
  backflag(value): void {
    parseInt(value) === 1 ? this.originIdShow = true : this.originIdShow = false;
  }

  /** 关闭模态框回调 */
  close(e: MouseEvent) {
    e.preventDefault();
    this.modal.destroy();
  }
}
