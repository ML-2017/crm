import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { AchieService } from '../../../../service/achie.service';
import { SalereqService } from '../../../../service/salereq.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { transferUserConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-invoice-value-adjust',
  templateUrl: './value-adjust.component.html',
})
export class MarketingInvoiceValueAdjustComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  listRecord: any = {};
  validateForm: FormGroup;
  // 调整类型
  adjustType = this.cacheService.getNone('ddl')['FHD_SYNC_SCORE_LOG_TYPE'];
  i: any;
  /** 责任人选择 */
  liableUserConfig: selectModal = transferUserConfig({});
  /** 责任人 */
  liableUserData: any;
  isShow: boolean = false
  searchSchema: SFSchema = {
    properties: {},
  };
  constructor(
    private modal: NzModalRef,
    private _achieService: AchieService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      adjust_type: [null, [Validators.required]], //调整类型
      origin_price: [null, [Validators.required]], //原参考价
      change_price: [null, [Validators.required]], //变更参考价
      adjust_num: [null, [Validators.required]], //调整数量
      score: [null, [Validators.required]], //调整分值
      liable_user_id: [null, [Validators.required]], //责任人
      desc: [null, [Validators.required]] //描述
    });
  }

  ngOnInit(): void {
    this.validateForm.patchValue({
      origin_price: this.listRecord.deal_price, //原参考价
    });
    this._salereqService.view(this.listRecord.sale_request_id).subscribe((res) => {
      if (res.code === 0) {
        this.liableUserData = res.data.creator
      }
    });
  }
  //获取调整分值
  getReprintScore() {
    let formData = this.validateForm.getRawValue();
    // （原参考价-变更参考价）*调整数量
    if (formData.origin_price && formData.change_price && formData.adjust_num) {
      this.validateForm.patchValue({
        score: ((formData.origin_price - formData.change_price) * formData.adjust_num).toFixed(2),
      });
    }
  }
  /**
   * 类型值变更回调
   * @param {number} value 变更后的值
   */
  typeChange(value: number): void {
    if (value == 1) {
      this.getReprintScore()
      this.isShow = true
      this.validateForm.patchValue({
        score: null, //调整分值
      });
    } else {
      this.isShow = false
      this.validateForm.patchValue({
        change_price: 0, //变更参考价
        adjust_num: 0, //调整数量
        score: null, //调整分值
      });
    }
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (value.adjust_type != 1) {
      delete value.origin_price
      delete value.change_price
      delete value.adjust_num
    }
    this._achieService.addFhdScore(this.listRecord.id, value).subscribe((res) => {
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
