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
  selector: 'app-fleeing-goods-apply-uactive-edit',
  templateUrl: './active-edit.component.html',
})
export class FleeingGoodsApplyAactiveEditComponent extends BaseForm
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
  userConfig: selectModal = userConfig({});
  deliveryCompanyData: any = {}
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 是否 */
  yesornoOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'];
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
      goods_id: [{ value: null, disabled: true }, [Validators.required]],
      batch_no: [{ value: null, disabled: true }, [Validators.required]],
      s_batch_no: [{ value: null, disabled: true }, [Validators.required]],
      box_code: [{ value: null, disabled: true }, [Validators.required]],
      is_handle_once: [null],
      handle_once_result: [null],
      sale_request_id: [null, [Validators.required]],
      ddate: [null],
      deal_price: [null, [Validators.required]],
      dept_id: [{ value: null, disabled: true }, [Validators.required]],
      user_id: [null, [Validators.required]],
      customer_id: [{ value: null, disabled: true }, [Validators.required]],
      delivery_company_id: [null, [Validators.required]],
      area: [{ value: null, disabled: true }, [Validators.required]],
      sales_month: [{ value: null, disabled: true }],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.saleRequestoodsConfig = saleRequestoodsConfig({
        params: {
          goods_id: this.record.goods_id,
          apply_dtl_id: this.record.id
        },
      });
      this._fleeingGoodsService.viewFleeingGoodsApplyDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.validateForm.patchValue({
            goods_id: data.goods_id,
            batch_no: data.batch_no,
            s_batch_no: data.s_batch_no,
            box_code: data.box_code,
            is_handle_once: data.is_handle_once,
            handle_once_result: data.handle_once_result,
            sale_request_id: data.sale_request_id,
            ddate: data.ddate,
            deal_price: data.deal_price,
            dept_id: data.dept_id,
            user_id: data.user_id,
            customer_id: data.customer_id,
            delivery_company_id: data.delivery_company_id,
            area: data.area,
            sales_month: data.sales_month,
          });
          this.goodsData = data.goods
          this.userData = data.user
          this.customerData = data.customer
          this.deliveryCompanyData = data.delivery_company
          this.i = res.data;
        }
      });
    }
  }
  /**
 * 发货单选择回调
 * @param {any} data 当前选择的数据
 */
  saleRequestChange(data: any): void {
    this.validateForm.patchValue({
      ddate: data[0].ddate,
      deal_price: data[0].deal_price,
      dept_id: data[0].dept_id,
      user_id: data[0].creator_id,
      customer_id: data[0].customer_id,
      delivery_company_id: data[0].delivery_company_id,
      area: data[0].customer ? data[0].customer.province_name : '',
      sales_month: data[0].sales_month,
    });
    this.userData = data[0].creator
    this.customerData = data[0].customer
    this.deliveryCompanyData = data[0].company
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value): void {
    this._fleeingGoodsService.editFleeingGoodsApplyDtlActive(this.record.id, value).subscribe((res) => {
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
