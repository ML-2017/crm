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
import { transferUserConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-achie-score-translation-edit',
  templateUrl: './edit.component.html',
})
export class AchieScoreReprintEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  validateForm: FormGroup;
  // 调整类型
  adjustType = this.cacheService.getNone('ddl')['FHD_SYNC_SCORE_LOG_TYPE'];
  i: any;
  /** 责任人选择 */
  liableUserConfig: selectModal = transferUserConfig({});
  /** 责任人 */
  liableUserData: any;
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
      fhd_id: [null], //发货单号
      cstname: [null], //区域经理
      ccusname: [null], //配送公司
      cpersonname: [null], //业务员
      cinvname: [null], //品名
      cinvstd: [null], //规格
      adjust_type: [null], //调整类型
      origin_price: [null, [Validators.required]], //原参考价
      change_price: [null, [Validators.required]], //变更参考价
      adjust_num: [null, [Validators.required]], //调整数量
      score: [null, [Validators.required]], //调整分值
      liable_user_id: [null, [Validators.required]], //责任人
      desc: [null], //描述
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._achieService.viewFhdScore(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            fhd_id: res.data.fhd_id, //发货单号
            cstname: res.data.fhd.cstname, //区域经理
            ccusname: res.data.fhd.ccusname, //配送公司
            cpersonname: res.data.fhd.cpersonname, //业务员
            cinvname: res.data.fhd.cinvname, //品名
            cinvstd: res.data.fhd.cinvstd, //规格
            adjust_type: res.data.adjust_type, //调整类型
            origin_price: res.data.origin_price, //原参考价
            change_price: res.data.change_price, //变更参考价
            adjust_num: res.data.adjust_num, //调整数量
            score: res.data.score, //调整分值
            liable_user_id: res.data.liable_user_id, //责任人
            desc: res.data.desc, //描述
          });
          if (res.data.adjust_type != 1) {
            this.validateForm.patchValue({
              origin_price: null, //原参考价
              change_price: null, //变更参考价
              adjust_num: null, //调整数量
            });
          }
          this.i = res.data;
          this.liableUserData = res.data.liable_user
        }
      });
    }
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
    }
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      value.id = this.record.id
      if (value.adjust_type != 1) {
        delete value.origin_price
        delete value.change_price
        delete value.adjust_num
      }
      this._achieService.editFhdScore(this.record.id, value).subscribe((res) => {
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
