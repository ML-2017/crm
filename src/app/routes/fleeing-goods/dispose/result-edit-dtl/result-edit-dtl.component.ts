import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { year } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { goodsDataConfig, userConfig, companyConfig, saleRequestoodsConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-fleeing-goods-dispose-result-edit-dtl',
  templateUrl: './result-edit-dtl.component.html',
})
export class FleeingGoodsDisposeResultEditDtlComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {}
  validateForm: FormGroup;
  i: any;
  /** 货品配置 */
  goodsData: any = {}
  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({});
  /** 是否 */
  yesornoOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'];
  /** 部门选择数据 */
  deptOptions: NzTreeNodeOptions[] = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _fleeingGoodsService: FleeingGoodsService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      goods_id: [{ value: null, disabled: true }, [Validators.required]],
      batch_no: [{ value: null, disabled: true }, [Validators.required]],
      s_batch_no: [{ value: null, disabled: true }, [Validators.required]],
      box_code: [{ value: null, disabled: true }, [Validators.required]],
      sale_request_id: [{ value: null, disabled: true }, [Validators.required]],
      ddate: [{ value: null, disabled: true }],
      deal_price: [{ value: null, disabled: true }],
      iquantity: [{ value: null, disabled: true }],
      score: [{ value: null, disabled: true }],
      ch_iquantity: [null, [Validators.required]],
      score_divide_amount: [null, [Validators.required]],
      unactive_score_divide_amount: [null, [Validators.required]],
      deduction_rule: [null, [Validators.required]],
      penalty_amount: [null],
      voucher_fee: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._fleeingGoodsService.viewFleeingGoodsDisposeResultDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let data = res.data
          this.validateForm.patchValue({
            goods_id: data.goods_id,
            batch_no: data.batch_no,
            s_batch_no: data.s_batch_no,
            box_code: data.box_code,
            is_handle_once: data.is_handle_once,
            handle_once_result: data.handle_once_result,
            sale_request_id: data.sale_request_id,
            ddate: data.ddate,
            deal_price: data.deal_price,
            iquantity: data.iquantity,
            score: data.score,
            ch_iquantity: data.ch_iquantity,
            score_divide_amount: data.score_divide_amount,
            unactive_score_divide_amount: data.unactive_score_divide_amount,
            deduction_rule: data.deduction_rule,
            penalty_amount: data.penalty_amount,
            voucher_fee: data.voucher_fee,
          });
          this.goodsData = data.goods
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value): void {
    console.log("value", value)
    this._fleeingGoodsService.editFleeingGoodsDtlResult(this.record.id, value).subscribe((res) => {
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
