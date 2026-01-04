import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { companyConfig } from '../../../../selects/index.select';
import { format } from 'date-fns';

@Component({
  selector: 'app-recognition-paymentconfirm-edit',
  templateUrl: './edit.component.html',
})
export class RecognitionPaymentconfirmEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 配送公司选择 */
  companyConfig: selectModal = companyConfig({ params: { disabled: 1 } });
  /** 配送公司 */
  delivery_company: any
  /** 银行选择 */
  bankConfig: selectModal = {
    url: '/bank/list',
    filterId: 'id',
    filterName: 'bank_name',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: '科目编码',
        index: 'bank_code'
      },
      {
        title: '科目名称',
        index: 'bank_name',
      }
    ],
  };
  /** 银行 */
  bankList: any
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _paymentConfirmService: PaymentConfirmService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      bank_id: [null, [Validators.required]], //结算科目
      // recipient: [null, [Validators.required]], //对方名称
      delivery_company_id: [null, [Validators.required]], //配送公司
      jy_date: [format(new Date(), 'YYYY-MM-DD'), [Validators.required]], //交易日期
      hbj: [null, [Validators.required]], //行标记
      dk_money: [null, [Validators.required]], //到款金额
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.validateForm.patchValue({
        sys_company_id: this.record.sys_company_id,
        bank_id: this.record.bank_data ? this.record.bank_data.id : null, //结算科目
        // recipient: this.record.recipient, //对方名称
        delivery_company_id: this.record.delivery_company_id, //配送公司
        jy_date: this.record.jy_date, //交易日期
        hbj: this.record.hbj, //行标记
        dk_money: this.record.dk_money //到款金额
      });
      this.bankList = this.record.bank_data
      this.delivery_company = {
        id: this.record.delivery_company_id,
        name: this.record.cus_name,
      }
      this.i = this.record;
    }

  }

  //所属公司回调
  sysCompanyChange(value) {
    this.companyConfig.params['sys_company_id'] = value;
    this.validateForm.patchValue({
      delivery_company_id: null,
    });
    this.delivery_company = []
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    value.bank_id = Number(value.bank_id)
    value.jy_date = format(value.jy_date, 'YYYY-MM-DD');
    if (this.record.id > 0) {
      this._paymentConfirmService.editPaymentCd(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._paymentConfirmService.addPaymentCd(value).subscribe((res) => {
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
