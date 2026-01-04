import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { ObtainService } from '../../../../service/obtain.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { year } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { companyConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-obtain-quota-edit',
  templateUrl: './edit.component.html',
})
export class ObtainQuotaEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  /** 年份列表 */
  yearOptions: SFSchemaEnum[] = year(0).map(m => ({ label: `${m}年`, value: m })).reverse();
  /** 所属公司 */
  companiesOptions: SFSchemaEnumType[] = filterSysCompany(this.cacheService.getNone('companies'));
  /** 借支类别 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['JZ_TYPE'];
  /** 部门 */
  depts: any;
  /** 业务员选择 */
  cpersonConfig: selectModal = {
    url: '/uf/sync/customer/list',
    filterId: 'id',
    filterName: 'name',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id'
      },
      {
        title: '业务员名称',
        index: 'name',
      },
      {
        title: '身份证号码',
        index: 'idcard',
      },
      {
        title: 'NCC编码',
        index: 'ncc.code',
      },
    ],
  };
  /** 业务员 */
  operator: any
  /** 配送公司选择 */
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 配送公司 */
  delivery_company: any
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _obtainService: ObtainService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      year: [new Date().getFullYear(), [Validators.required]],  // 所属年份
      sys_company_id: [null, [Validators.required]], //所属公司
      type: [null, [Validators.required]], //借支类别
      dept_id: [null, [Validators.required]], //部门名称
      delivery_company_id: [null, [Validators.required]], //配送公司
      operator_id: [null, [Validators.required]], //业务员
      amount: [null, [Validators.required]], //借支额度
      payment_days: [null, [Validators.required]], //付款期限
      begin_at: [null, [Validators.required]], //生效日期
      end_at: [null, [Validators.required]], //失效日期
      memo: [null], //回款周期
      remark: [null]//备注
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._obtainService.viewQuota(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            year: res.data.year, //年度
            sys_company_id: res.data.sys_company_id, //所属公司
            type: res.data.type, //借支类别
            dept_id: res.data.dept_id, //部门名称
            delivery_company_id: res.data.delivery_company_id, //配送公司 14405
            operator_id: res.data.operator_id, //业务员 52820
            amount: res.data.amount, //借支额度
            payment_days: res.data.payment_days, //付款期限
            begin_at: res.data.begin_at, //生效日期
            end_at: res.data.end_at, //失效日期
            memo: res.data.memo, //回款周期
            remark: res.data.remark, //备注
          });
          let params = {
            dept_config_name: res.data.type == 1 ? 'jz-quota-dept' : "jz-quota-customer"
          }
          this.getDeptSettingSelect(params)
          this.operator = res.data.operator
          this.delivery_company = res.data.company
          this.i = res.data;
        }
      });
    } else {
      let begin_at = `${new Date().getFullYear()}-01-01`
      let end_at = `${new Date().getFullYear()}-12-31`
      this.validateForm.patchValue({
        begin_at: begin_at, //生效日期
        end_at: end_at, //失效日期
      });
    }
  }
  /** 结束日期禁用条件 */
  disabledEndDate = (endValue: Date): boolean => {
    if (!endValue || !this.validateForm.value.begin_at) {
      return false;
    }
    return endValue <= this.validateForm.value.begin_at;
  }
  /**
   * 类型值变更回调
   * @param {number} value 变更后的值
   */
  typeChange(value: number): void {
    const defaultValues = {
      delivery_company_id: value === 1 ? 0 : null,
      operator_id: value === 1 ? 0 : null,
      payment_days: value === 1 ? 0 : null,
      dept_id: null
    };
    this.validateForm.patchValue(defaultValues);
    let params = {
      dept_config_name: value == 1 ? 'jz-quota-dept' : "jz-quota-customer"
    }
    this.getDeptSettingSelect(params)
  }

  //年份change
  yearChange(value): void {
    let begin_at = `${value}-01-01`
    let end_at = `${value}-12-31`
    this.validateForm.patchValue({
      begin_at: begin_at, //生效日期
      end_at: end_at, //失效日期
    });
  }
  // 获取部门
  getDeptSettingSelect(params: object): void {
    this._obtainService.getDeptSettingSelect(params).subscribe((res) => {
      if (res.code === 0) {
        this.depts = res.data
      }
    });
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0 && this.type == 'edit') {
      this._obtainService.editQuota(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else if (this.record.id > 0 && this.type == 'change') {
      this._obtainService.changeQuota(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._obtainService.addQuota(value).subscribe((res) => {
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
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
