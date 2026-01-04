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
import { fleeingGoodsConfig } from '../../../../selects/goods.select';

@Component({
  selector: 'app-fleeing-goods-dispose-fleeing-goods-add',
  templateUrl: './fleeing-goods-add.component.html',
})
export class FleeingGoodsDisposeFleeingGoodsAddComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  mainData: any = {}
  validateForm: FormGroup;
  i: any;
  fleeingGoodsData: any = {}
  fleeingGoodsConfig: selectModal = fleeingGoodsConfig({ params: {} });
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
      apply_dtl_ids: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.fleeingGoodsConfig.params.apply_id = this.record.apply_id
    this.fleeingGoodsConfig.params.customer_id = this.record.customer_id;
    this.fleeingGoodsConfig.params.delivery_company_id = this.record.delivery_company_id;
  }

  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value): void {
    let params = {
      handle_id: this.record.id,
      apply_dtl_ids: value.apply_dtl_ids
    }
    this._fleeingGoodsService.addFleeingGoodsDtl(params).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  /** 窜货申请单选择接口数据预处理  */
  applyDtlRes = (data: any[]): any[] => {
    data.forEach(item => {
      item.name = item.id;
    });
    return data;
  };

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
