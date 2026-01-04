import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { AgreementForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { isEmpty, cloneDeep } from 'lodash';
import {
  customerConfig,
  companyConfig,
} from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-marketing-saleagreement-edit',
  templateUrl: './edit.component.html',
})
export class MarketingSaleagreementEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  /** 是否复制 */
  isCopy: boolean;
  /** 表单 */
  validateForm: FormGroup;
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 协议类型 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['AGREEMENT.TYPE'];
  /** 结算方式 */
  settleTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['SALE_AGREEMENT.SETTLE_TYPE'];
  /** 付款方式 */
  payTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['AGREEMENT.PAY_TYPE'];
  /** 货款方式 */
  hkTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['AGREEMENT.HK.TYPE'];
  /** 客户 */
  customer: any;
  /** 商业公司 */
  company: any;
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({
    params: { favor: 1 },
    attr: 'customer',
  });
  /** 商业公司 */
  companyConfig: selectModal = companyConfig({
    params: { disabled: 1 },
    attr: 'company',
  });

  constructor(
    private modal: NzModalRef,
    private _saleagreementService: SaleagreementService,
    private _injector: Injector,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]], // 所属公司
      customer_id: [{ value: null, disabled: true }], // 客户
      company_id: [{ value: null, disabled: true }, [Validators.required]], // 商业公司
      agno: [null, [Validators.required]], // 协议编号
      type: [null, [Validators.required]], // 协议类型
      begin_date: [null, [Validators.required]], // 协议生效日
      end_date: [null, [Validators.required]], // 协议终止日
      sign_date: [null], // 签署日期
      memo: [null], // 备注

      //授信协议
      agreement_credit: this.fb.group({
        client: [null], // 法人委托人
        entrust: [null], // 委托书有效日
        sx_table: [null], // 授信申请表
        check_table: [null], // 审批表信息
        hk_type: [null], // 货款方式
        company_table: [null], // 商业公司调查表
        write_date: [null], // 填表日期
      }),

      //购销合同
      agreement_buysell: this.fb.group({
        quality_standard: [null], // 质量标准
        shipping_method: [null], // 运输方式
        shipping_fee: [null], // 运输费用
        pay_and_valid: [null], // 付款方式及合同期限
        breach_of_contract: [null], // 违约责任
        agreement_matter: [null], // 双方约定事项
      }),

      other_company: [null], // 其他商业公司
      cover_area: [null], // 协议销售范围
      deposit: [null], // 保证金
      return_team: [null], // 退保证金条款
      settle_type: [null], // JS方式
      other_settle_type: [null], // 其他JS方式
      pay_type: [null], // 付款方式
      pay_at: [null], // 付款时间
      pass_date: [null], // 授信周期
      pass_sum: [null], // 授信金额
      supplementary_provision: [null], // 补充条款
    });
  }

  get creditForm(): FormGroup {
    return this.validateForm.get('agreement_credit') as FormGroup;
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.queryDetail((res) => {
        if (this.isCopy) {
          this.validateForm.get('customer_id').enable();
          this.validateForm.get('company_id').enable();
        } else {
          this.setFormDisabledItems(
            this.validateForm,
            ['sys_company_id', 'customer_id', 'company_id'],
            res.data.dtl_count,
          );
        }
      });
    } else {
      // 新增时设置签署日期为当前日期
      this.validateForm.patchValue({
        sign_date: new Date(),
      });
    }

    this.validateForm.get('type').valueChanges.subscribe(val => {
      if (val == 3) {
        this.isValidator('client,entrust,sx_table,hk_type,company_table', true, this.creditForm);
      } else {
        this.isValidator('client,entrust,sx_table,check_table,hk_type,company_table,write_date', false, this.creditForm);
        this.clearFormVal('client,entrust,sx_table,check_table,hk_type,company_table,write_date', this.creditForm);
      }
    });

    // 审批表信息
    this.creditForm.controls['sx_table'].valueChanges.subscribe(val => {
      if (val == 1) {
        this.isValidator('check_table', true, this.creditForm);
      } else {
        this.isValidator('check_table', false, this.creditForm);
      }
    });

    // 商业公司调查表
    this.creditForm.controls['company_table'].valueChanges.subscribe(val => {
      if (val == 1) {
        this.isValidator('write_date', true, this.creditForm);
      } else {
        this.isValidator('write_date', false, this.creditForm);
      }
    });
  }

  /**
   * 查询详情
   * @param {Function} callback
   */
  queryDetail(callback?: Function): void {
    this._saleagreementService.view(this.record.id).subscribe(res => {
      this.i = res.data;
      if (typeof callback === 'function') {
        callback(res);
      }
      if (res.code === 0) {
        this.customer = res.data.customer;
        this.company = res.data.company;
        const data = cloneDeep(res.data);
        //hack
        data['agreement_buysell'] = data.agreement_buysell || {};
        data['agreement_credit'] = data.agreement_credit || {};
        data['entrust'] = data.agreement_credit.entrust_start && data.agreement_credit.entrust_end ? [data.agreement_credit.entrust_start, data.agreement_credit.entrust_end] : null;

        this.validateForm.patchValue(data);
        this.creditForm.get('entrust').setValue(data['entrust']);
        this.setSysCompanyID();
      }
    });
  }

  /** 协议类型选择项发生变化回调 */
  typeChange(value: number): void {
    if (value == 3) {
      this.creditForm.patchValue({
        client: null,
        entrust: null,
        sx_table: null,
        check_table: null,
        hk_type: null,
        company_table: null,
        write_date: null,
      });
    }
  }

  /** 授信申请表选择项发生变化回调 */
  sxTableChange(value: number): void { }

  /** 商业公司调查表选择项发生变化回调 */
  companyTableChange(value: number): void { }

  /**
   * 设置是否校验
   * @param {string} fields 控件字段名, 多个用逗号分割
   * @param {boolean} 是否校验
   */
  isValidator(fields: string, isValid: boolean, form?: FormGroup): void {
    const field_arr = fields.split(',');
    const _control = form ? form.controls : this.validateForm.controls;
    field_arr.forEach(field => {
      if (!isValid) {
        _control[field].clearValidators();
        _control[field].updateValueAndValidity();
      } else {
        _control[field].setValidators([Validators.required]);
        _control[field].updateValueAndValidity();
      }
    });
  }

  /**
   * 清空指定表单控件值
   * @param {string} fields 控件字段
   */
  clearFormVal(fields, form?: FormGroup): void {
    const f = fields.split(',');
    const _control = form || this.validateForm;
    f.forEach(val => {
      _control.patchValue({ [val]: null });
    });
  }

  /**
   * 移除表单项
   * @param {string} fields 要移除的字段, 多个用逗号分割
   */
  removeControls(fields: string): void {
    const array = fields.split(',');
    array.forEach(field => {
      this.validateForm.removeControl(field);
    });
  }

  /**
   * 所属公司值变化回调
   * @param {number|number[]} value
   */
  sysCompanyChange(): void {
    this.setSysCompanyID();
    this.setFormDisabledItems(
      this.validateForm,
      ['customer_id', 'company_id'],
      !this.validateForm.value.sys_company_id,
    );
    this.validateForm.patchValue({
      customer_id: null,
      company_id: null,
    });
  }

  /** 客户|商业公司查询参数 */
  setSysCompanyID() {
    this.customerConfig.params.sys_company_id = this.validateForm.value.sys_company_id;
    this.companyConfig.params.sys_company_id = this.validateForm.value.sys_company_id;
  }

  /**
   * 提交表单
   * @param {AgreementForm} value
   */
  submitForm(value: AgreementForm) {
    const formData = this.getFormatFormData(value);
    if (this.record.id > 0 && !this.isCopy) {
      this._saleagreementService
        .edit(this.record.id, formData)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._saleagreementService.add(formData).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(res.data && res.data.id);
        }
      });
    }
  }

  /**
   * 表单数据 to 后台接收的格式
   * @param {AgreementForm} value
   */
  getFormatFormData(value: AgreementForm) {
    this.dateFormat(value, 'begin_date,end_date,sign_date,pay_at');
    //授信协议
    const agr_credit = value['agreement_credit'] || {};
    this.dateFormat(agr_credit, 'entrust,write_date');
    const [entrust_start, entrust_end] = isEmpty(agr_credit['entrust']) ? [null, null] : agr_credit['entrust'];
    agr_credit['entrust_start'] = entrust_start;
    agr_credit['entrust_end'] = entrust_end;
    delete agr_credit['entrust'];
    //协议类型
    const type = value['type'];
    const data = JSON.parse(JSON.stringify(value));
    //判断 非 授信协议
    if (type != 3) {
      data['agreement_credit'] = null;
    }
    // 判断为购销合同
    if (type != 2 && type != 6) {
      data['agreement_buysell'] = null;
    }
    return data;
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
