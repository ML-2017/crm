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
import { goodsDataConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-sg-recognition-transfer-sg-refund-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionTransferSgRefundApplyEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  sys_company_id: string
  ids: []
  type: string
  validateForm: FormGroup;
  i: any;
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 款项类型数据 */
  skxtypeData: any[] = this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'];
  /** 货品配置 */
  goodsData: any = {}
  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({});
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
      ids: [null, [Validators.required]],
      type: [null, [Validators.required]],
      sys_company_id: [null, [Validators.required]],
      region: [null, [Validators.required]],
      goods_id: [null],
      bank_account: [null, [Validators.required]],
      bank_deposit: [null, [Validators.required]],
      bank_no: [null, [Validators.required]],
      memo: [null],
    });
  }

  ngOnInit(): void {
    this.goodsDataConfig.params = {
      sys_company_id: this.sys_company_id
    };
    this.validateForm.patchValue({
      type: this.type,
      sys_company_id: this.sys_company_id,
      ids: this.ids
    });
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    this._sgRecognitionService.addManySgTk(value).subscribe((res) => {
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
