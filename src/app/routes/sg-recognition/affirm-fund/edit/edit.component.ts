import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { HonorcheckService } from '../../../../service/honorcheck.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { filterSysCompany } from '../../../../utils/utils';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { payerListConfig } from '../../../../selects/index.select';
import { format } from 'date-fns';

@Component({
  selector: 'app-sg-recognition-affirm-fund-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionAffirmFundEditmponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  i: any;
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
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
  /** 打款人 */
  payer_List: any
  payerListConfig: selectModal = payerListConfig({
    params: {},
  });
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    public _sgRecognitionService: SgRecognitionService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]], //所属公司
      payer_id: [null, [Validators.required]], //对方名称
      jy_date: [null, [Validators.required]], //交易日期
      hbj: [null, [Validators.required]], //行标记
      dk_money: [null, [Validators.required]], //到款金额
      bank_id: [null, [Validators.required]], //结算科目
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._sgRecognitionService.viewPayment(this.record.id).subscribe((res) => {
        const data = res.data;
        if (res.code === 0) {
          this.validateForm.patchValue({
            sys_company_id: data.sys_company_id,
            bank_id: data.bank_data ? data.bank_data.id : null, //结算科目
            payer_id: data.payer_id, //对方名称
            jy_date: data.jy_date, //交易日期
            hbj: data.hbj, //行标记
            dk_money: data.dk_money //到款金额
          });
          this.bankList = data.bank_data
          this.payer_List = data.payer
          this.payerListConfig.params['sys_company_id'] = data.sys_company_id;
        }
      });
    }

  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    value.jy_date = format(value.jy_date, 'YYYY-MM-DD');
    if (this.record.id > 0) {
      this._sgRecognitionService.editPayment(this.record.id, value).subscribe((res) => {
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
