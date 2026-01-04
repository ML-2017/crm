import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-settlement-apply-apply-detail-fhd',
  templateUrl: './list.component.html',
})
export class SettlementApplyApplyDetailFhdComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/settlement/dtl/fhd_list';
  record: any = {};
  ageMsg = ''
  searchSchema: SFSchema = { properties: {} };

  /** 付款明细 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      fixed: 'left',
    },
    { title: '配送公司', index: 'delivery_company.name' },
    { title: '货品', index: 'goods.name', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '规格', index: 'goods.type' },
    { title: '发货单ID', index: 'id' },
    { title: '销售申请单', index: 'sale_request_id', filter: { type: 'keyword', key: 'sale_request_id' } },
    { title: '批号', index: 'cbatch', filter: { type: 'keyword', key: 'goods_batch' } },
    { title: '流向数量', index: 'iquantity', key: 'iquantity', statistical: { type: 'sum', currency: false } },
    { title: '税率', index: 'itaxrate', render: 'itaxrate' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '标准配送费率', index: 'delivery_rate', render: 'delivery_rate' },
    { title: '中标价', index: 'bid_price' },
    { title: '基内JS数量', index: 'basis_sales_total', key: 'basis_sales_total', statistical: { type: 'sum', currency: false } },
    { title: '基内价', index: 'basis_price' },
    { title: '基内JS金额', index: 'basis_sales_money_total', render: 'basis_sales_money_total', key: 'basis_sales_money_total', statistical: { type: 'sum', currency: false } },
    { title: '基外JS数量', index: 'promotion_sales_total', key: 'promotion_sales_total', statistical: { type: 'sum', currency: false } },
    { title: '基外价', index: 'outside_basis_price' },
    { title: '未达量JS系数', index: 'rat' },
    { title: '计算时JS系数', index: 'settling_js_rat' },
    { title: '基外JS金额', index: 'promotion_sales_money_total', render: 'promotion_sales_money_total', key: 'promotion_sales_money_total', statistical: { type: 'sum', currency: false } },
    { title: '基外已结金额', index: 'promotion_sales_js_money_total', key: 'promotion_sales_js_money_total', statistical: { type: 'sum', currency: false } },
    { title: 'JS总额', index: 'js_money_total', width: '100px', className: 'text-center', fixed: 'right', key: 'js_money_total', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
