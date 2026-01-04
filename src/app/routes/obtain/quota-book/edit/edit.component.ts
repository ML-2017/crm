import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { ObtainService } from '../../../../service/obtain.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { customerConfig, companyConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-obtain-book-edit',
  templateUrl: './edit.component.html',
})
export class ObtainQuotaBookEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  /** 所属公司 */
  companiesOptions: SFSchemaEnumType[] = filterSysCompany(this.cacheService.getNone('companies'));
  /** 借支类别 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['JZ_TYPE'];
  /** 部门 */
  depts: any;
  /** 业务员选择 */
  cpersonConfig: selectModal = {
    url: '/uf/sync/customer/list',
    filterId: 'uf_code',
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
      sys_company_id: [null, [Validators.required]], //所属公司
      type: [null, [Validators.required]], //借支类别
      dept_id: [null, [Validators.required]], //部门名称
      delivery_company_id: [null, [Validators.required]], //配送公司
      operator_id: [null, [Validators.required]], //业务员
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._obtainService.viewBook(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            sys_company_id: res.data.sys_company_id, //所属公司
            type: res.data.type, //借支类别
            dept_id: res.data.dept_id, //部门名称
            delivery_company_id: res.data.delivery_company_id, //配送公司
            operator_id: res.data.operator_id, //业务员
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
    }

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
    if (this.record.id > 0) {
      this._obtainService.editBook(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._obtainService.addBook(value).subscribe((res) => {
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
