import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { SettlementApplyDetailedListComponent } from '../detailed-list/edit.component';

@Component({
  selector: 'app-settlement-apply-apply-detail',
  templateUrl: './list.component.html',
})
export class SettlementApplyApplyDetailComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/settlement/dtl/list';
  record: any = {};
  ageMsg = ''
  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号'
      }
    }
  };

  /** 付款明细 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      fixed: 'left',
    },
    { title: '消息', index: 'message', render: 'message' },
    { title: '流向ID', index: 'drug_flow_formal_id', render: 'drug_flow_formal_id' },
    {
      title: '直连',
      index: 'is_direct_connect',
    },
    { title: '配送日期', index: 'drug_flow.delivery_date' },
    { title: '配送公司', index: 'drug_flow.delivery_company' },
    { title: '终端名称', index: 'drug_flow.terminal_name', filter: { type: 'keyword', key: 'terminal_name' } },
    { title: '货品', index: 'drug_flow.goods_name' },
    { title: '规格', index: 'drug_flow.goods_type' },
    { title: '发货单ID', index: 'drug_flow.fhd.id' },
    { title: '销售申请单', index: 'drug_flow.sale_request_id' },
    { title: '批号', index: 'drug_flow.fhd.cbatch' },
    { title: '流向数量', index: 'drug_flow.quantity', key: 'drug_flow', statistical: { type: 'sum', currency: false } },
    { title: '税率', index: 'itaxrate', render: 'itaxrate' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '任务表', index: 'task_terminal', render: 'task_terminal' },
    { title: '终端任务量（片）', index: 'task_terminal.task_terminal_ledger.task_total' },
    { title: '终端已完成（片）', index: 'task_terminal.task_terminal_ledger.bquantity_num' },
    { title: '终端完成率', index: 'task_terminal.task_terminal_ledger.completion_rate', render: 'completion_rate' },
    { title: '客户任务量（片）', index: 'task_terminal.task.ledger.task_total' },
    { title: '客户已完成（片）', index: 'task_terminal.task.ledger.bquantity_num' },
    { title: '客户完成率', index: 'task_terminal.task.ledger.completion_rate' },
    { title: '标准配送费率', index: 'delivery_rate', render: 'delivery_rate' },
    { title: '中标价', index: 'bid_price' },
    { title: '基内JS数量', index: 'basis_sales', key: 'basis_sales', statistical: { type: 'sum', currency: false } },
    { title: '基内价', index: 'basis_price' },
    { title: { text: '基内JS金额', optionalHelp: '(基内价-(中标价*(1-标准配送费率)-含税单价)*(1-税率))*基内JS数量' }, index: 'basis_sales_money', render: 'basis_sales_money', key: 'basis_sales_money', statistical: { type: 'sum', currency: false } },
    { title: '基外JS数量', index: 'promotion_sales', key: 'promotion_sales', statistical: { type: 'sum', currency: false } },
    { title: '基外价', index: 'outside_basis_price' },
    { title: '未达量JS系数', index: 'rat' },
    { title: '计算时JS系数', index: 'settling_js_rat' },
    { title: { text: '基外JS金额', optionalHelp: '当终端完成率/客户完成率>=100%时，基外JS金额=(基外价-(中标价*(1-标准配送费率)-含税单价)*(1-税率))*基外JS数量，否则基外JS金额=(基外价-(中标价*(1-标准配送费率)-含税单价)*(1-税率))*基外JS数量*未达量JS系数' }, index: 'promotion_sales_money', render: 'promotion_sales_money', key: 'promotion_sales_money', statistical: { type: 'sum', currency: false } },
    { title: '基外已结金额', index: 'promotion_sales_js_money', key: 'promotion_sales_js_money', statistical: { type: 'sum', currency: false } },
    {
      title: 'JS总额', index: 'js_money', width: '100px',
      className: 'text-center',
      fixed: 'right', key: 'js_money', statistical: { type: 'sum', currency: false }
    },
  ];

  constructor(
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,) {
    super(_injector);
  }

  ngOnInit(): void {
  }


  add(): void {
    this.modal
      .create(
        SettlementApplyDetailedListComponent,
        { i: {}, record: this.record },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }


  /** 计算 */
  calc(): void {
    this._settlementJcService.calcDtl(this.record.id).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 关联任务表 */
  relevancy(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementJcService.dtlRelation(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除细单 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementJcService.dtlRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
