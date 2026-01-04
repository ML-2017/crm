import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { flowConfig } from '../../../../selects/index.select';
import { cloneDeep } from 'lodash';
import { deepGet } from '../../../../utils/utils-function';

@Component({
  selector: 'app-settlement-account-flow-select',
  templateUrl: './flow-select.component.html',
})
export class SettlementAccountFlowSelectComponent extends BaseForm implements OnInit {
  record: any = {};
  records: any[] = [];
  type: string;
  validateForm: FormGroup;
  i: any;
  /** 流向选择 */
  flowConfig: selectModal = flowConfig({ params: {} }, 'checkbox');
  flowItems: any[] = [];

  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      flow_ids: [null, [Validators.required]], // 流向
    });
  }

  ngOnInit(): void {
    const { goods_id, terminal_id } = this.record;
    const creator_id = deepGet(this.record, 'sale_record.creator_id');
    const promoter_id = deepGet(this.record, 'sale_record.promoter_id');
    const pageType = 'settlement'
    const autoIds = this.records.map(record => record.auto_id).join(',');
    if (this.type === 'promoter') {
      this.flowConfig.params = {
        creator_id,
        goods_id,
        promoter_id,
        pageType
      }
    } else if (this.type === 'invoice') {
      this.flowConfig.params = {
        fhd_auto_ids: autoIds,
        pageType
      }
    } else {
      this.flowConfig.params = {
        terminal_id: terminal_id,
        goods_id: goods_id,
        pageType
      }
    }
  }

  /**流向选择回调 */
  flowChange(item: any): void {
    const flowItems = cloneDeep(item);
    this.flowItems = flowItems.map((item, index) => {
      const { checked, ...rest } = item;
      if (item.agreement !== null) {
        rest.disabled = true;
      }
      return { ...rest, idx: index };
    });
  }

  /**
   * 提交表单
   */
  submitForm(): void {
    this.modal.close(this.flowItems);
  }
}
