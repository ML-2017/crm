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
import { goodsDataConfig, userConfig, companyConfig, saleRequestoodsConfig } from '../../../../selects/index.select';
import { first } from 'lodash';
@Component({
  selector: 'app-fleeing-goods-dispose-active-edit',
  templateUrl: './active-edit.component.html',
})
export class FleeingGoodsDisposeActiveEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {}
  validateForm: FormGroup;
  i: any;
  saleRequestData: any = {}
  saleRequestoodsConfig: selectModal = saleRequestoodsConfig({});
  /** 货品配置 */
  goodsData: any = {}
  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({});
  /**业务员 */
  customerData: any = {}
  /** 区域经理 */
  userData: any = {}
  /** 窜货产品线区域经理 */
  productUserData: any = {}
  /**窜货办事处主任 */
  officeUserData: any = {}
  deptLeaderData: any = {}
  /**窜货片区经理 */
  areaUserData: any = {}
  userConfig: selectModal = userConfig({});
  deliveryCompanyData: any = {}
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 是否 */
  yesornoOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'];
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  /**客户性质 */
  customerOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_HANDLE_CUSTOMER_TYPE'];
  /**窜货分类 */
  categoryOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_CATEGORY'];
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
      dept_id: [null, [Validators.required]],
      user_id: [null, [Validators.required]],
      customer_id: [{ value: null, disabled: true }, [Validators.required]],
      delivery_company_id: [null, [Validators.required]],
      agreement_area: [{ value: null, disabled: true }, [Validators.required]],
      province: [null],
      customer_type: [null],
      flow_verify: [1],
      guarantee_amount: [null],
      product_manager_id: [null],
      office_director_id: [null],
      area_manager_id: [null, [Validators.required]],
      dept_leader_id: [null],
      category: [null],
      other_remark: [null],
      analysis_remark: [null],
    });
  }

  /**
 * 窜货区域经理选择回调
 * @param {any} data 当前选择的数据
 */
  userChange(data: any): void {
    let userData = first(data)
    if (userData.checked) {
      this.validateForm.patchValue({
        dept_id: userData.dept_id,
      });
    }
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.saleRequestoodsConfig = saleRequestoodsConfig({
        params: {
          goods_id: this.record.goods_id,
        },
      });
      this._fleeingGoodsService.viewFleeingGoodsDisposeDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.validateForm.patchValue({
            dept_id: data.dept_id,
            user_id: data.user_id,
            customer_id: data.customer_id,
            delivery_company_id: data.delivery_company_id,
            agreement_area: data.agreement_area,
            province: data.province,
            customer_type: data.customer_type,
            flow_verify: data.flow_verify,
            guarantee_amount: data.guarantee_amount,
            product_manager_id: data.product_manager_id,
            office_director_id: data.office_director_id,
            area_manager_id: data.area_manager_id,
            dept_leader_id: data.dept_leader_id,
            category: data.category,
            other_remark: data.other_remark,
            analysis_remark: data.analysis_remark
          });
          this.goodsData = data.goods
          this.userData = data.user
          this.customerData = data.customer
          this.deliveryCompanyData = data.delivery_company
          this.productUserData = data.product_manager
          this.officeUserData = data.office_director
          this.areaUserData = data.area_manager
          this.deptLeaderData = data.dept_leader
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value): void {
    this._fleeingGoodsService.editFleeingGoodsHandle(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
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
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
