import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { merge } from 'lodash';
import { NzModalRef } from 'ng-zorro-antd';
import { PriceRequestForm, LastPriceForm } from '../../../../interface/from.interface';
import { PriceService } from '../../../../service/price.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import store from 'store';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { customerConfig, priceGoodsDgConfig } from '../../../../selects/index.select';
import { cloneDeep } from 'lodash';
@Component({
  selector: 'app-marketing-pricereq-edit',
  templateUrl: './edit.component.html',
})
export class MarketingPricereqEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  searchSchema: SFSchema = {
    properties: {},
  };
  /** 客户 */
  customer: any;
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({
    params: { favor: 1, formal: 1 },
    attr: 'customer',
  });
  /** 货品 */
  goods: any;
  /** 货品选择 */
  priceGoodsDgConfig: selectModal = priceGoodsDgConfig({
    params: { disabled: 0, dept_id: this.deepGet(store.get('user'), 'dept_id') },
    attr: 'dept_goods',
  });
  /** 货品id */
  goodsId: any;
  /** 价格类型 */
  priceTypeOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['PRICE.PRICE_TYPE'];
  /** 客户类型 */
  customerTypeOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['PRICE.CUSTOMER_TYPE'];

  constructor(
    private modal: NzModalRef,
    private _priceService: PriceService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      customer_id: [null, [Validators.required]], // 客户
      dept_goods_id: [null, [Validators.required]], // 货品
      deal_price: [null, [Validators.required]], // JS价
      price: [null, [Validators.required]], // 申请价
      price_type: [{ value: null, disabled: true }, [Validators.required]], // 价格类型
      price_expire: [null], // 失效日期
      memo: [null], // 备注
      // 调价说明
      customer_type: [null, [Validators.required]], // 客户类型
      last_three_month_sales: [{ value: null, disabled: true }, [Validators.required]], // 近3个月的销售合计（盒）
      sales_num: [null, [Validators.required]], // 现月销量（盒）
      adjust_memo: [null, [Validators.required]], // 调价原因
      adjust_effect: [null, [Validators.required]], // 调价预期效果
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._priceService.viewReq(this.record.id).subscribe(res => {
        if (res.code === 0) {
          // 合并部门货品到货品部门
          res.data.dept_goods = merge({ goods: res.data.goods }, res.data.dept_goods);
          this.validateForm.patchValue({
            price_type: res.data.price_type,
            price_expire: res.data.price_expire,
            memo: res.data.memo,
            price: res.data.price,
            deal_price: res.data.deal_price,
            customer_id: res.data.customer_id,
            dept_goods_id: res.data.dept_goods_id,
            customer_type: res.data.customer_type,
            last_three_month_sales: res.data.last_three_month_sales,
            sales_num: res.data.sales_num,
            adjust_memo: res.data.adjust_memo,
            adjust_effect: res.data.adjust_effect,
          });
          this.customer = res.data.customer
          this.goods = res.data.dept_goods
          this.goodsId = res.data.goods_id
          this.i = res.data;
          this.customerTypeChange(res.data.customer_type)
        }
      });
    }
  }

  /**
   * 根据customer_type客户类型改变必填项
   */
  customerTypeChange(value: number) {
    if (value === 1) {
      this.validateForm.get('customer_type').setValidators([Validators.required]);
      this.validateForm.get('sales_num').setValidators([Validators.required]);
      this.validateForm.get('adjust_memo').setValidators([Validators.required]);
      this.validateForm.get('adjust_effect').setValidators([Validators.required]);
    } else {
      this.validateForm.get('customer_type').clearValidators();
      this.validateForm.get('sales_num').clearValidators();
      this.validateForm.get('adjust_memo').clearValidators();
      this.validateForm.get('adjust_effect').clearValidators();
    }
    this.validateForm.get('customer_type').updateValueAndValidity();
    this.validateForm.get('last_three_month_sales').updateValueAndValidity();
    this.validateForm.get('sales_num').updateValueAndValidity();
    this.validateForm.get('adjust_memo').updateValueAndValidity();
    this.validateForm.get('adjust_effect').updateValueAndValidity();
  }

  getLastPriceType(params: LastPriceForm): void {
    let data = cloneDeep(params)
    if (this.record.id) data.exclude_id = this.record.id
    this._priceService.getLastPriceType(data).subscribe(res => {
      if (res.code === 0) {
        const data: any = res.data
        if (data.type == 1) {
          this.customerTypeChange(1)
          this.validateForm.patchValue({
            price_type: 1,
            last_three_month_sales: data.sales,
            sales_num: Math.floor(data.sales / 3),
          });
          const year = new Date().getFullYear();
          const month = new Date().getMonth() + 1;
          const day = new Date().getDate();
          const currentDate = `${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day}`;
          if (currentDate >= `${year}-12-25`) {
            this.validateForm.patchValue({
              price_expire: `${year + 1}-12-25`,
            });
          } else {
            this.validateForm.patchValue({
              price_expire: `${year}-12-25`,
            });
          }
          this.validateForm.get('price_expire').setValidators([Validators.required]);
        } else {
          this.validateForm.get('price_expire').clearValidators();
          this.customerTypeChange(0)
          this.validateForm.patchValue({
            price_type: 0,
            price_expire: null,
          });
        }
        this.validateForm.get('price_expire').updateValueAndValidity();
      }
    });
  }

  /**
   * 客户选择回调
   * @param {any} items 当前选择的值
   */
  customerChange(items: any[]) {
    if (first(items).checked) {
      let formData = this.validateForm.getRawValue()
      if (formData.deal_price && formData.customer_id && this.goodsId) {
        let params = {
          customer_id: formData.customer_id,
          goods_id: this.goodsId,
          deal_price: formData.deal_price
        }
        this.getLastPriceType(params)
      }
    }
  }
  /**
   * 部门货品选择回调
   * @param {any} items 当前选择的值
   */
  goodsChange(items: any[]) {
    if (first(items).checked) {
      this.goodsId = first(items).goods_id
      let formData = this.validateForm.getRawValue()
      if (formData.deal_price && formData.customer_id && this.goodsId) {
        let params = {
          customer_id: formData.customer_id,
          goods_id: this.goodsId,
          deal_price: formData.deal_price
        }
        this.getLastPriceType(params)
      }
    }
  }

  /**
   * 获取js价
   */
  getDealPrice() {
    let formData = this.validateForm.getRawValue();
    if (formData.deal_price && formData.customer_id && this.goodsId) {
      let params = {
        customer_id: formData.customer_id,
        goods_id: this.goodsId,
        deal_price: formData.deal_price
      }
      this.getLastPriceType(params)
    }
  }
  /**
   * 提交表单
   * @param {PriceRequestForm} value
   */
  submitForm(value: PriceRequestForm): void {
    if (this.record.id > 0) {
      this._priceService.editReq(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._priceService.addReq(value).subscribe(res => {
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
