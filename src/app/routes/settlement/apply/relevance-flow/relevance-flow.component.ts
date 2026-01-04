import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-settlement-apply-relevance-flow',
  templateUrl: './relevance-flow.component.html',
})
export class SettlementApplyRelevanceFlowComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单ID */
  settlementId: number;

  schema: SFSchema = {
    properties: {
      drug_flow_formal_ids: { type: 'string', title: '流向选择' },
    },
    required: ['drug_flow_formal_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $drug_flow_formal_ids: {
      widget: 'select-modal',
      config: <selectModal>{
        url: null,
        modalSize: 1200,
        filterName: 'id',
        checkboxTagPath: 'id',
        scroll: { x: '1600px' },
        resProcess: (item) => {
          return item.map((m) => {
            if (m.sy_quantity == 0) {
              m.disabled = true;
            }
            return m;
          });
        },
        searchSchema: {
          properties: {
            id: {
              type: 'string',
              title: '流向ID',
              ui: { placeholder: '请输入流向ID' },
            },
            terminal_name: {
              type: 'string',
              title: '终端名称',
              ui: { placeholder: '请输入终端名称' },
            },
            single: {
              type: 'boolean',
              title: '仅查可结算流向',
              ui: {
                widget: 'checkbox'
              }
            },
          }
        },
        columns: [
          { title: '流向ID', index: 'id', type: 'checkbox', fixed: 'left', width: '100px', },
          {
            title: '', index: 'id',
            format: item => {
              return `${item.disabled && item.sy_quantity > 0 ? `<span class="red">压批</span>` : ''}`;
            },
          },
          { title: '流向', index: 'flow_type_name' },
          { title: '直连', index: 'is_direct_connect' },
          { title: '商业配送公司', index: 'company_name' },
          {
            title: '货品(ID/名称/规格)', index: 'goods_id',
            format: item => {
              return `${item.goods_id}/${item.goods_name}/${item.goods_type}`;
            },
          },
          { title: '批号', index: 'goods_package' },
          { title: '终端名称', index: 'terminal_name' },
          { title: '配送日期', index: 'delivery_date' },
          { title: '数量', index: 'quantity' },
          { title: '剩余', index: 'sy_quantity' },
          { title: '预占', index: 'yz_quantity' },
          { title: '是否票折', index: 'is_ticket_discount' },
          { title: '票折金额', index: 'ticket_discount_ledger_amount' },
        ],
        showTags: [
          { title: 'ID', index: 'id', type: 'checkbox' },
          { title: '区域经理', index: 'creator_name' },
          { title: '部门名称', index: 'dept_name' },
        ],
      }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _settlementApplyService: SettlementApplyService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$drug_flow_formal_ids.config.url = `/drug_flow/formal/settlement_select?settlement_dtl_id=${this.record.id}`;
  }

  save(value: any) {
    value = Object.assign(value, { settlement_dtl_id: this.record.id });
    this._settlementApplyService.drugFlowAdd(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
