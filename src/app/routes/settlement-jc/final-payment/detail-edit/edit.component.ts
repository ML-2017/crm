import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { format } from 'date-fns';
import { idCard } from '../../../../utils/form-validator';
import { SettlementJcService } from '../../../../service/settlement-jc.service';

@Component({
  selector: 'app-settlement-jc-client-task-edit',
  templateUrl: './edit.component.html',
})
export class SettlementFinalPaymentEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  // 拜访形式
  selectType = this.cacheService.getNone('ddl')['CENTRALIZED_PROCUREMENT_REST_LOG.TYPE'];
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _settlementJcService: SettlementJcService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      type: [2, [Validators.required]],
      amount: [null, [Validators.required]],
      memo: [null]
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementJcService.viewRestLog(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            type: res.data.type,
            amount: res.data.amount,
            memo: res.data.memo,
          });
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    let data = JSON.parse(JSON.stringify(value))
    data.sys_company_id = this.mainData.sys_company_id
    data.promoter_id = this.mainData.promoter_id
    data.dept_id = this.mainData.dept_id
    data.creator_id = 0
    if (this.record.id) {
      this._settlementJcService
        .editRestLog(this.record.id, data)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._settlementJcService.addRestLog(data).subscribe(res => {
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
