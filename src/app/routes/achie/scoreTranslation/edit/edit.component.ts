import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { AchieService } from '../../../../service/achie.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { fhdListConfig } from '../../../../selects/jzd.select';
import { transferUserConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-achie-score-translation-edit',
  templateUrl: './edit.component.html',
})
export class AchieScoreTranslationEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  copies: 0
  i: any;
  /** 发货单选择 */
  fhdListConfig: selectModal = fhdListConfig({});
  /** 货品 */
  fhdData: any;
  /** 开单人选择 */
  transferUserConfig: selectModal = transferUserConfig({});
  /** 开单人 */
  transferUserData: any;
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _achieService: AchieService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sale_request_id: [null, [Validators.required]], //手写单号
      fhd_id: [null, [Validators.required]], //发货单号
      copies: [null, [Validators.required]], //件数
      supply_price: [null, [Validators.required]], //实际供价
      actual_score: [null, [Validators.required]], //实际分值
      is_check: 0, //是否开单审核人
      transfer_num: [null, [Validators.required]], //划出件数
      transfer_score: [null, [Validators.required]], //划出分值
      transfer_user_id: [null, [Validators.required]], //划入开单人
      is_transfer: 0, //是否划入开单人
      desc: [null], //备注
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._achieService.viewFhdScoreAdjust(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            sale_request_id: res.data.sale_request_id, //手写单号
            fhd_id: res.data.fhd_id, //发货单号
            copies: res.data.transfer_num, //件数
            supply_price: res.data.iquantity_piece, //实际供价
            actual_score: res.data.actual_score, //实际分值
            is_check: res.data.is_check, //是否开单审核人
            transfer_num: res.data.transfer_num, //划出件数
            transfer_score: res.data.transfer_score, //划出分值
            transfer_user_id: res.data.transfer_user_id, //划入开单人
            is_transfer: res.data.is_transfer, //是否划入开单人
            desc: res.data.desc, //备注
          });
          this.i = res.data;
          this.fhdData = res.data.fhd
          this.transferUserData = {
            id: res.data.transfer_user_id,
            name: res.data.transfer_user_name
          }
        }
      });
    }

  }

  /**
 * 选择发货单回调
 * @param {any} item 当前选择的值
 */
  fhdChange(item: any): void {
    if (item.length > 0 && item[0].iquantity_piece) {
      this.validateForm.patchValue({
        sale_request_id: item[0].sale_request_id,
        copies: item[0].iquantity_piece,
        supply_price: item[0].deal_price,
      });
      this.copies = item[0].iquantity_piece
      this.getTransferScore()
    }
  }
  //获取划出分值
  getTransferScore() {
    let formData = this.validateForm.getRawValue();
    // 【划出件数】*（【实际分值】/【件数】）
    if (formData.copies && formData.actual_score && formData.transfer_num) {
      this.validateForm.patchValue({
        transfer_score: (formData.transfer_num * (formData.actual_score / formData.copies)).toFixed(2),
      });
    }

  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      value.id = this.record.id
      this._achieService.editFhdScoreAdjust(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._achieService.addFhdScoreAdjust(value).subscribe((res) => {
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
