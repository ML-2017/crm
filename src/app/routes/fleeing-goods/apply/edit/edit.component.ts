import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { year } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { customerConfig, companyConfig, userConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-fleeing-goods-apply-edit',
  templateUrl: './edit.component.html',
})
export class FleeingGoodsApplyEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  /** 年份列表 */
  yearOptions: SFSchemaEnum[] = year(0).map(m => ({ label: `${m}年`, value: m })).reverse();
  /**季度列表 */
  quarterOptions = [{ label: '一季度', value: 1 }, { label: '二季度', value: 2 }, { label: '三季度', value: 3 }, { label: '四季度', value: 4 }]
  /** 来源 */
  sourceOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_APPLY_SOURCE_TYPE'];
  /** 客户 */
  customer: any;
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({
    params: { favor: 1 },
    attr: 'customer',
  });
  /** 商业公司 */
  company: any;
  /** 商业公司 */
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 是否 */
  yesornoOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'];
  /** 被窜区域经理数据 */
  unactiveUserData: any;
  /** 被窜产品线经理数据 */
  unactiveProductUserData: any;
  /** 被窜分公司领导数据 */
  unactiveOfficeUserData: any;
  /** 被窜大区领导数据 */
  unactiveAreaUserData: any;
  /**被窜事业部领导 */
  unactiveDeptLeaderData: any
  /** 区域经理 */
  userConfig: selectModal = userConfig({});
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _fleeingGoodsService: FleeingGoodsService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      year: [{ value: new Date().getFullYear(), disabled: true }, [Validators.required]],  // 所属年份
      quarter: [{ value: this.getQuarter(format(new Date(), 'YYYY-MM-DD')), disabled: true }, [Validators.required]], //季度
      source_type: [null, [Validators.required]], //来源
      register_at: [format(new Date(), 'YYYY-MM-DD')],
      proof_of_buy_at: [format(new Date(), 'YYYY-MM-DD')],
      proof_of_provide_at: [format(new Date(), 'YYYY-MM-DD')],
      unactive_customer_id: [null],
      unactive_delivery_company_id: [null],
      find_at: [format(new Date(), 'YYYY-MM-DD')],
      is_provide_flow: [null],
      unactive_accord_area: [null],
      amount: [null],
      unactive_user_id: [null, [Validators.required]],
      unactive_dept_id: [null, [Validators.required]],
      unactive_product_manager_id: [null],
      unactive_office_director_id: [null],
      unactive_area_manager_id: [null, [Validators.required]],
      unactive_dept_leader_id: [null],
      remark: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._fleeingGoodsService.viewFleeingGoodsApply(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.validateForm.patchValue({
            year: data.year,  // 所属年份
            quarter: data.quarter, //季度
            source_type: data.source_type, //来源
            register_at: data.register_at,
            proof_of_buy_at: data.proof_of_buy_at,
            proof_of_provide_at: data.proof_of_provide_at,
            unactive_customer_id: data.unactive_customer_id,
            unactive_delivery_company_id: data.unactive_delivery_company_id,
            find_at: data.find_at,
            is_provide_flow: data.is_provide_flow,
            unactive_accord_area: data.unactive_accord_area,
            amount: data.amount,
            unactive_user_id: data.unactive_user_id,
            unactive_dept_id: data.unactive_dept_id,
            unactive_product_manager_id: data.unactive_product_manager_id,
            unactive_office_director_id: data.unactive_office_director_id,
            unactive_area_manager_id: data.unactive_area_manager_id,
            unactive_dept_leader_id: data.unactive_dept_leader_id,
            remark: data.remark,
          });
          this.customer = data.unactive_customer
          this.company = data.unactive_delivery_company
          this.unactiveUserData = data.unactive_user
          this.unactiveProductUserData = data.unactive_product_manager
          this.unactiveOfficeUserData = data.unactive_office_director
          this.unactiveAreaUserData = data.unactive_area_manager
          this.unactiveDeptLeaderData=data.unactive_dept_leader
          this.i = res.data;
        }
      });
    }
  }
  //窜货登记时间回调
  registerAtChange(date) {
    this.validateForm.patchValue({
      year: new Date(date).getFullYear(),  // 所属年份
      quarter: this.getQuarter(format(date, 'YYYY-MM-DD')), //季度
    });
  }
  // 根据日期判断季度
  getQuarter(str) {
    let date = new Date(str)
    let month = date.getMonth() + 1;
    let quarter;
    if (month >= 1 && month <= 3) {
      quarter = 1;
    } else if (month >= 4 && month <= 6) {
      quarter = 2;
    } else if (month >= 7 && month <= 9) {
      quarter = 3;
    } else {
      quarter = 4;
    }
    return quarter;
  }
  //来源回调 
  sourceTypeChange(value: number): void { }
  /**
   * 被窜区域经理选择回调
   * @param {any} data 当前选择的数据
   */
  unactiveUserChange(data: any): void {
    this.validateForm.patchValue({
      unactive_dept_id: data[0].dept_id
    });
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    value.register_at = format(value.register_at, 'YYYY-MM-DD')
    value.proof_of_buy_at = format(value.proof_of_buy_at, 'YYYY-MM-DD')
    value.proof_of_provide_at = format(value.proof_of_provide_at, 'YYYY-MM-DD')
    value.find_at = format(value.find_at, 'YYYY-MM-DD')
    if (this.record.id > 0) {
      this._fleeingGoodsService.editFleeingGoodsApply(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._fleeingGoodsService.addFleeingGoodsApply(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(res.data && res.data.id);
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
