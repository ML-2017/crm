import { Component, OnInit, Injector } from '@angular/core';
import { SFSchemaEnumType } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { DiscountService } from '../../../../service/discount.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { agreementLoanSaleRequestForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { filterAttr } from '../../../../utils/utils';
import { customerConfig, companyConfig, reqContactConfig, goodsPriceConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-marketing-salereq-edit-provis-agreement',
  templateUrl: './edit-provis-agreement.component.html',
})
export class MarketingSalereqEditProvisAgreementComponent extends BaseForm implements OnInit {
  /** 模态框 */
  record: any = {};
  originIdShow: boolean;
  validateForm: FormGroup;
  i: any;
  /** 是否显示 [收货人选择] 项 */
  iSendtoSelectorShow: boolean;
  /** 客户 */
  customer: any;
  /** 合同 */
  agreement: any;
  /** 收货人 */
  contact: any;
  /** 商业公司 */
  company: any;
  /** 货品 */
  goods: any;
  /** 协议类型 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['AGREEMENT.TYPE'];
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');

  /** 客户选择 */
  customerConfig: selectModal = customerConfig({ params: { favor: 1, formal: 1 } });

  /** 商业公司 */
  companyConfig: selectModal = companyConfig({ params: { disabled: 0 } });

  /** 收货人 */
  contactConfig: selectModal = reqContactConfig({ params: { disabled: 0, duty: 2 } });

  /**货品信息 */
  goodsPriceConfig: selectModal = goodsPriceConfig({ params: { disabled: 0, } });

  constructor(
    private modal: NzModalRef,
    private _salereqService: SalereqService,
    private _discountService: DiscountService,
    private fb: FormBuilder,
    private _injector: Injector,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [{ value: null, disabled: true }, [Validators.required]],
      customer_id: [{ value: null, disabled: true }, [Validators.required]],
      delivery_company_id: [{ value: null, disabled: true }, [Validators.required]],
      goods_id: [{ value: null, disabled: true }, [Validators.required]],
      sale_request_id: [{ value: null, disabled: true }, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.company = this.i.company || null;
    this.customer = this.i.customer || null;
    this.goods = this.record.goods
    this.validateForm.patchValue(this.record);
  }

  /**
   * 提交表单
   * @param {agreementLoanSaleRequestForm} value
   */
  submitForm(value: agreementLoanSaleRequestForm): void {
    const param = filterAttr(['sale_request_id', 'goods_id'], value);
    param.goods_id = this.record.goods_id
    this._salereqService.addAgreementLoanSaleRequest(param).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(res.data);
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
