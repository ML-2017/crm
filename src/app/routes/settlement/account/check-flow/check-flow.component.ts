import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-settlement-account-check-flow',
  templateUrl: './check-flow.component.html',
})
export class SettlementAccountCheckFlowComponent extends TableBasis implements OnInit {
  url: string = '/drug_flow/formal/get_all_flow_by_fhd';
  exportUrl: string = '/drug_flow/formal/export_all_flow_by_fhd';
  record: any
  type: string;
  searchSchema: SFSchema = { properties: {} };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    {
      title: '应用结算',
      index: 'settlement_ids',
      type: 'link',
      render: 'settlement',
    },
    { title: '是否直连', index: 'is_direct_connect' },
    { title: '配送商业', render: 'delivery_company' },
    { title: '终端名称', index: 'terminal_name', render: 'terminal_name' },
    { title: '终端性质', index: 'terminal_property_name' },
    { title: '省市区', render: 'region' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods_type' },
    { title: '销售日期', index: 'delivery_date' },
    { title: '批号', index: 'goods_package' },
    { title: '流向数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '销售价格', index: 'goods_sale_price' },
    { title: '销售申请单号', index: 'id', render: 'sale_request_id' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    const { auto_id } = this.record;
    this.url = `/drug_flow/formal/get_all_flow_by_fhd?fhd_auto_id=${auto_id}&type=${this.type}`;
    this.exportUrl = `/drug_flow/formal/export_all_flow_by_fhd?fhd_auto_id=${auto_id}&type=${this.type}`;
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/marketing/salereq', data.sale_request_id]);
    this.nzmodal.close();
  }
}
