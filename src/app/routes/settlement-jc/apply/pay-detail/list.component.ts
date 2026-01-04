import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementJcService } from '../../../../service/settlement-jc.service';

@Component({
  selector: 'app-settlement-apply-pay-detail',
  templateUrl: './list.component.html',
})
export class SettlementApplyPayDetailComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/settlement/allocation_list';
  record: any = {};
  ageMsg = ''
  searchSchema: SFSchema = {
    properties: {

    }
  };

  /** 付款明细 */
  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      fixed: 'left',
    },
    { title: 'JS细单ID', index: 'settlement_dtl_id', },
    { title: '流向ID', index: 'settlement_dtl.drug_flow_formal_id' },
    { title: '配送公司', index: 'settlement_dtl.drug_flow.company.name' },
    { title: '终端名称', index: 'settlement_dtl.drug_flow.terminal_name' },
    { title: '货品', index: 'settlement_dtl.drug_flow.goods_name' },
    { title: '规格', index: 'settlement_dtl.drug_flow.goods_type' },
    { title: '发货单ID', index: 'settlement_dtl.drug_flow.fhd.id' },
    { title: '销售申请单', index: 'settlement_dtl.drug_flow.sale_request_id' },
    { title: '批号', index: 'settlement_dtl.drug_flow.fhd.cbatch' },
    { title: 'JS总额', index: 'settlement_dtl.js_money' },
    { title: '分配金额', index: 'allocation_money' },
    { title: '累计分配金额', index: 'acc_allocated' },
    { title: '付款ID', index: 'payment_id' },
    { title: '是否付款', index: 'is_pay_text' },
    { title: '付款时间', index: 'pay_date' },
  ];

  constructor(
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,) {
    super(_injector);
  }

  ngOnInit(): void {
  }
}
