import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { companyConfig, goodsDataConfig, payerListConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-bond-refund-edit',
  templateUrl: './edit.component.html',
})
export class BondRefundEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  /**单位 */
  deliveryCompanyData: any
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'];
  /** 货品配置 */
  goodsData: any = {}
  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({});
  /** 打款人 */
  payer_List: any
  payerListConfig: selectModal = payerListConfig({
    params: {},
  });
  skTypeList: any = this.cacheService.getNone('ddl')['SG-TK.TYPE']
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _sgRecognitionService: SgRecognitionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      is_tg: [null, [Validators.required]],
      delivery_company_id: [null, [Validators.required]],
      region: [null, [Validators.required]],
      goods_id: [null],
      payer_id: [null, [Validators.required]],
      bank_account: [null, [Validators.required]],
      bank_deposit: [null, [Validators.required]],
      bank_no: [null, [Validators.required]],
      type: [null, [Validators.required]],
      amount: [null, [Validators.required]],
      memo: [null],
      operator_id: [null]
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.payerListConfig.params['sys_company_id'] = this.record.sys_company_id;
      this.validateForm.patchValue({
        sys_company_id: this.record.sys_company_id,
        is_tg: this.record.id,
        operator_id: this.record.operator_id
      });
      this.record.money = Number(this.record.money)
      this.goodsDataConfig.params = {
        sys_company_id: this.record.sys_company_id
      };
      if (this.record.type === 2 || this.record.type === 1) {
        this.validateForm.patchValue({
          type: this.record.type
        });
      }
    }
  }

  /**判断付款金额是否大于0并且小于等于可用金额 */
  isAmountValid(): boolean {
    let formData = this.validateForm.getRawValue();
    return formData.amount > 0 && formData.amount <= this.record.can_refund_fee;
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    this._sgRecognitionService.addTkApply(value).subscribe((res) => {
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
