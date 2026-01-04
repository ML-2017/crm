import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first } from 'lodash';
import { SFSchemaEnumType } from '@delon/form';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { getDrugFlowConfig, getSettlementDtlConfig } from '../../../../selects/index.select';
import { settlementDtlAddForm } from '../../../../interface/from.interface';
import { SFSchema, SFUISchema } from '@delon/form';
@Component({
  selector: 'app-settlement-apply-detailed-list',
  templateUrl: './edit.component.html',
})
export class SettlementApplyDetailedListComponent extends BaseForm implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  drugFlowData: any
  /** 流向 */
  getDrugFlowConfig: selectModal = getDrugFlowConfig({
    params: {},
    searchSchema: <SFSchema>{
      properties: {
        customer_name: {
          type: 'string',
          title: '业务员名称',
        },
        delivery_company_name: {
          type: 'string',
          title: '配送公司名称',
        },
        terminal_name: {
          type: 'string',
          title: '终端名称',
        },
        goods_id: {
          type: 'string',
          title: '货品ID',
        },
        goods_name: {
          type: 'string',
          title: '货品名称',
        },
        goods_type: {
          type: 'string',
          title: '货品规格',
        },
        delivery_date_from: {
          type: 'string',
          title: '配送日期',
          ui: {
            widget: 'date',
            end: 'delivery_date_to'
          },
        },
        delivery_date_to: {
          type: 'string',
          title: '配送日期',
          ui: {
            widget: 'date',
          },
        },
      }
    },
    searchUi: <SFUISchema>{
      '*': {
        spanLabelFixed: 90,
        grid: { span: 6 },
      },
    },
  }, 'checkbox');
  /** 历史结算单 */
  getSettlementDtlConfig: selectModal = getSettlementDtlConfig({ params: {} }, 'checkbox');

  jsType = ''
  constructor(
    private fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      ids: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.getDrugFlowConfig.params.settlement_id = this.record.id;
    this.getSettlementDtlConfig.params.settlement_id = this.record.id;
    this.jsType = String(this.record.js_type);
  }

  /**
   * 提交表单
   * @param {settlementDtlAddForm} value
   */
  submitForm(value: settlementDtlAddForm): void {
    value.settlement_id = this.record.id
    this._settlementJcService.settlementDtlAdd(value).subscribe((res) => {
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

  /** 关闭模态框回调 */
  close(e: MouseEvent) {
    e.preventDefault();
    this.modal.destroy();
  }
}