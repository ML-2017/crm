import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { DiscountService } from '../../../../service/discount.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm, JsTypeForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { goodsPriceConfig, agreementConfig, centralizedProcurementTaskGoodsConfig } from '../../../../selects/index.select';
import { ModalHelper } from '@delon/theme';
import { MarketingSalereqEditProvisAgreementComponent } from '../edit-provis-agreement/edit-provis-agreement.component';
import { SFSchemaEnumType } from '@delon/form';

@Component({
  selector: 'app-marketing-salereq-statement-edit',
  templateUrl: './statement-edit.component.html',
})
export class MarketingSalereqStatementEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 主单数据 */
  master_record: any;
  /** 货品 */
  goodsPriceData: any;
  /** 备案 */
  // salerecordData: any;
  /** 协议 */
  agreementData: any;
  /** 库存提示 */
  isShowInventory: Boolean = false;
  InventoryMsg = '';
  /**是否js类型更改 */
  isJs: Boolean = false;
  /**是否没有正式/借支协议 */
  notAgreementFlag: Boolean = false;
  /**借支类型 */
  agreement_type = 0
  /** JS类型 */
  jsTypes: SFSchemaEnumType[] = []
  /** 任务单选择 */
  centralizedProcurementTaskGoodsConfig: selectModal = centralizedProcurementTaskGoodsConfig({ params: {} });
  taskGoodsData: any
  goodsId: any
  goodsPriceConfig: selectModal;
  agreementConfig: selectModal = agreementConfig({});
  // salerecordConfig: selectModal = salerecordConfig({});
  deal_price: number = 0
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _salereqService: SalereqService,
    private _discountService: DiscountService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      price_id: [null, [Validators.required]],
      unit_price: [null, [Validators.required]],
      new_discount: [0, [Validators.required]],
      quantity: [null, [Validators.required]],
      js_type: [null, [Validators.required]],
      // suggest_batch: [null],
      memo: [null],
      goods_id: [null],
      task_goods_id: [null],
      // sale_record_dtl_id: [null],
      agreement_id: [null],
    });
  }

  ngOnInit(): void {
    /** 价格货品选择 */
    this.goodsPriceConfig = goodsPriceConfig({
      params: {
        disabled: 0,
        customer_id: this.master_record.customer_id,
        sys_company_id: this.master_record.sys_company_id,
        creator_id: this.master_record.creator_id,
        lock_delivery_company_id: this.master_record.delivery_company_id,
        dept_id: this.deepGet(this.master_record, 'creator.dept_id'),
        province_id: this.deepGet(this.master_record, 'customer.province_id')
      },
    });

    if (this.record.id > 0) {
      this._salereqService.viewDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          res.data.id = res.data.price_id;
          this.deal_price = res.data.deal_price
          this.i = res.data;
          this.goodsId = res.data.goods_id;
          this.goodsPriceData = res.data;
          // this.salerecordData = res.data.sale_record_dtl;
          this.taskGoodsData = res.data.task_goods;
          this.getJsType({
            sys_company_id: this.master_record.sys_company_id,
            dept_id: this.deepGet(this.master_record, 'creator.dept_id'),
            deal_price: res.data.deal_price,
            unit_price: res.data.unit_price
          })
          if (!this.isJs) {
            const agreementDtl = res.data.agreement_dtl;
            const loanAgreement = res.data.loan_agreement && this.master_record.is_cant_jz_agreement === '否';
            if (agreementDtl) {
              this.agreementData = {
                name: `${this.deepGet(res.data, 'agreement_dtl.agreement.type_name')} ${this.deepGet(res.data, 'agreement_dtl.agreement.agno') || ''}`,
                id: this.deepGet(res.data, 'agreement_dtl.agreement_id')
              };
              this.agreement_type = 1;
            } else if (loanAgreement) {
              this.agreementData = {
                name: `借支协议# ${this.deepGet(res.data, 'loan_agreement.id')}`,
                id: this.deepGet(res.data, 'loan_agreement.id')
              };
              this.agreement_type = 2;
            } else {
              this.getAgreementForSaleRequest();
            }
          }

          this.validateForm.patchValue({
            price_id: res.data.price_id,
            unit_price: res.data.unit_price,
            new_discount: res.data.new_discount,
            quantity: res.data.quantity,
            js_type: res.data.js_type,
            task_goods_id: res.data.task_goods_id,
            // suggest_batch: res.data.suggest_batch,
            memo: res.data.memo,
            goods_id: res.data.goods_id,
            // sale_record_dtl_id: this.deepGet(res.data, 'sale_record_dtl.id'),
            agreement_id: res.data.agreement_dtl ? this.deepGet(res.data, 'agreement_dtl.agreement_id') : this.deepGet(res.data, 'loan_agreement.id'),
          });
        }
      });
    }
  }

  /**
   * 获取JS类型
   * @param {JsTypeForm} item
   */
  getJsType(item: JsTypeForm): void {
    let initJsTypes = this.cacheService.getNone('ddl')[
      'SALE_REQ_DTL.JS_TYPE'
    ];
    this._salereqService.getJsType(item).subscribe((res) => {
      const targetValues = res.data
      this.jsTypes = initJsTypes.filter((item) => targetValues.includes(item.value));

    });
  }
  //单价变更
  unitPriceBlur() {
    let formData = this.validateForm.getRawValue();
    if (formData.price_id) {
      this.getJsType({
        sys_company_id: this.master_record.sys_company_id,
        dept_id: this.deepGet(this.master_record, 'creator.dept_id'),
        deal_price: this.deal_price,
        unit_price: formData.unit_price,
      })
      this.validateForm.patchValue({
        js_type: null,
      });
    }

  }
  /**
   * 提交表单
   * @param {SalereqDtlForm} value
   */
  submitForm(value: SalereqDtlForm): void {
    value = Object.assign({ sale_request_id: this.master_record.id, agreement_type: this.agreement_type }, value);
    if (this.isJs) {
      value.task_goods_id = value.js_type == 3 ? value.task_goods_id : 0,
        this._salereqService.editDtlJs(this.record.id, value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      if (value.quantity == 0) {
        this._message.info('数量不能为0,请重新输入!');
        return
      }
      if (this.record.id > 0) {
        this._salereqService.editDtl(this.record.id, value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      } else {
        this._salereqService.addDtl(value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      }
    }

  }

  /**
   * 新建临时借支协议
   */
  showProvisionaAgreement(): void {
    this.modalHelper
      .create(
        MarketingSalereqEditProvisAgreementComponent,
        {
          i: this.master_record,
          record: {
            sys_company_id: this.master_record.sys_company_id,
            customer_id: this.master_record.customer_id,
            company_id: this.master_record.delivery_company_id,
            goods_id: this.goodsId,
            goods: this.goodsPriceData,
            sale_request_id: this.master_record.id,
          },
        },
        { size: 'md' },
      )
      .subscribe(data => {
        this.agreementData = {
          name: `借支协议# ${data.id}`,
          id: data.id
        }
        this.validateForm.get('agreement_id').setValue(data.id);
        this.notAgreementFlag = false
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

  /** 货品价格预处理 */
  goodsPriceRes = (data: any[]): any[] => {
    data.forEach((item) => {
      item.disabled = item.goods.delivery_company_is_lock
    });
    return data;
  };

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
  /**
   * 查询协议列表供销售申请单选择
   */
  getAgreementForSaleRequest(): void {
    this._salereqService.getAgreementForSaleRequest({ sale_request_id: this.master_record.id, goods_id: this.goodsId }).subscribe(res => {
      if (res.code === 0) {
        if (res.count > 0) {
          this.agreement_type = 1
          let data = first(res.data)
          this.agreementData = {
            name: `${data.type_name} ${data.agno || ''}`,
            id: data.id
          }
          this.validateForm.get('agreement_id').setValue(data.id);
          this.notAgreementFlag = false
        } else if (res.count === 0 && this.master_record.is_cant_jz_agreement === '否') {
          this._salereqService.getAgreementLoanForSaleRequest({ sale_request_id: this.master_record.id, goods_id: this.goodsId }).subscribe(res => {
            if (res.code === 0) {
              this.agreement_type = 2
              if (res.count === 0) {
                this.notAgreementFlag = true
                this.agreementData = null
                this.validateForm.get('agreement_id').setValue('');
              } else {
                this.notAgreementFlag = false
                let data = first(res.data)
                this.agreementData = {
                  name: `借支协议# ${data.id}`,
                  id: data.id
                }
                this.validateForm.get('agreement_id').setValue(data.id);
              }
            }
          });
        } else {
          this.agreement_type = 1
          this.agreementData = null
          this.validateForm.get('agreement_id').setValue('');
        }
      }
    });
  }
  /**
   * 选择客户回调
   * @param {any} items 当前选择的值
   */
  goodsPriceChange(items: any): void {
    this.goodsPriceData = first(items)
    this.goodsPriceConfig.params = Object.assign(this.goodsPriceConfig.params, {
      price_id: first(items) && first(items).id,
    });
    this.goodsId = first(items) && first(items).goods_id
    if (items.length > 0) {
      this.validateForm.patchValue({
        unit_price: items[0].unit_price ? items[0].unit_price : items[0].price,
        goods_id: items[0].goods_id,
      });
      if (first(items).checked && !this.isJs) {
        this.validateForm.patchValue({
          js_type: null,
        });
        this.deal_price = Number(first(items).deal_price)
        this.getAgreementForSaleRequest()
        this.getJsType({
          sys_company_id: this.master_record.sys_company_id,
          dept_id: this.deepGet(this.master_record, 'creator.dept_id'),
          deal_price: Number(first(items).deal_price),
          unit_price: Number(first(items).unit_price) ? Number(first(items).unit_price) : Number(first(items).price),
        })
      }
    }
  }
}
