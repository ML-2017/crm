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

@Component({
  selector: 'app-fleeing-goods-apply-split-order',
  templateUrl: './split-order.component.html',
})
export class FleeingGoodsApplyapplySplitOrderEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {};
  apply_dtl_ids = []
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
  /**窜货分公司领导 */
  officeUserData: any = {}
  /**窜货大区领导 */
  areaUserData: any = {}
  deptLeaderData: any = {}
  userConfig: selectModal = userConfig({});
  deliveryCompanyData: any = {}
  companyConfig: selectModal = companyConfig({});
  /** 是否 */
  yesornoOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'];
  /**客户性质 */
  customerOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_HANDLE_CUSTOMER_TYPE'];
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
      dept_id: [{ value: null, disabled: true }],
      user_id: [null, [Validators.required]],
      customer_id: [{ value: null, disabled: true }, [Validators.required]],
      delivery_company_id: [null, [Validators.required]],
      agreement_area: [{ value: null, disabled: true }, [Validators.required]],
      sales_month: [{ value: null, disabled: true }],
      province: [null],
      customer_type: [null],
      flow_verify: [null],
      guarantee_amount: [null],
      product_manager_id: [null],
      office_director_id: [null],
      area_manager_id: [null, [Validators.required]],
      dept_leader_id: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.saleRequestoodsConfig = saleRequestoodsConfig({
        params: {
          goods_id: this.record.goods_id,
        },
      });
      this._fleeingGoodsService.viewFleeingGoodsApplyDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.validateForm.patchValue({
            dept_id: data.dept_id,
            user_id: data.user_id,
            customer_id: data.customer_id,
            delivery_company_id: data.delivery_company_id,
            agreement_area: data.area,
            sales_month: data.sales_month,
            province: null,
            customer_type: data.customer_type,
            flow_verify: null,
            guarantee_amount: null,
            product_manager_id: null,
            office_director_id: null,
            area_manager_id: null,
            dept_leader_id: null,
          });
          this.userData = data.user
          this.customerData = data.customer
          this.deliveryCompanyData = data.delivery_company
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
    console.log("value", value, this.apply_dtl_ids)
    value.apply_dtl_ids = this.apply_dtl_ids
    this._fleeingGoodsService.splitFleeingGoodsApplyDtlActive(this.mainData.id, value).subscribe((res) => {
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
