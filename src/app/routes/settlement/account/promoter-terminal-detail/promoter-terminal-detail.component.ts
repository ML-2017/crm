import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { deepGet } from '../../../../utils/utils-function';
@Component({
  selector: 'app-settlement-account-promoter-terminal-detail',
  templateUrl: './promoter-terminal-detail.component.html',
})
export class SettlementAccountPromoterTerminalDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '';
  record: any
  typeName: string;
  path: string;
  searchSchema: SFSchema = { properties: {} };

  columns: STColumn[] = [
    { title: '流向ID', index: 'id' },
    { title: '配送商业', render: 'delivery_company' },
    { title: '终端名称', render: 'terminal' },
    { title: '终端性质', index: 'property_name' },
    { title: '省市区', render: 'region' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    { title: '销售日期', index: 'delivery_date' },
    { title: '批号', index: 'goods_package' },
    { title: '流向数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '已结数量', index: 'settled_qty', key: 'settled_qty', statistical: { type: 'sum', currency: false } },
    { title: '预占数量', index: 'settling_qty', key: 'settling_qty', statistical: { type: 'sum', currency: false } },
    { title: '未结数量', index: 'unsettled_qty', key: 'unsettled_qty', statistical: { type: 'sum', currency: false } },
    { title: '回款数量', index: 'hk_qty', key: 'hk_qty', statistical: { type: 'sum', currency: false } },
    { title: '可结数量', index: 'settlement_qty', key: 'settlement_qty', statistical: { type: 'sum', currency: false } },
    { title: '销售申请单号', index: 'id', render: 'sale_request_id' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    const { goods_id, price_1, terminal_id } = this.record;
    const creator_id = deepGet(this.record, 'sale_record.creator_id');
    const promoter_id = deepGet(this.record, 'sale_record.promoter_id');
    if (this.path === 'promoter') {
      if (this.typeName === 'unsettledQuantity') {
        this.url = `/drug_flow/formal/get_all_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&promoter_id=${promoter_id}`;
        this.exportUrl = `/drug_flow/formal/export_all_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&promoter_id=${promoter_id}`;
      } else {
        const type = this.typeName === 'historySettled' ? 1 : 2;
        this.url = `/drug_flow/formal/get_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&price_1=${price_1}&promoter_id=${promoter_id}&type=${type}`;
        this.exportUrl = `/drug_flow/formal/export_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&price_1=${price_1}&promoter_id=${promoter_id}&type=${type}`;
      }
    } else if (this.path === 'terminal') {
      if (this.typeName === 'unsettledQuantity') {
        this.url = `/drug_flow/formal/get_all_flow_by_area?goods_id=${goods_id}&terminal_id=${terminal_id}`;
        this.exportUrl = `/drug_flow/formal/export_all_flow_by_area?goods_id=${goods_id}&terminal_id=${terminal_id}`;
      } else {
        const type = this.typeName === 'historySettled' ? 1 : this.typeName === 'inProcessQuantity' ? 2 : 3;
        this.url = `/drug_flow/formal/get_flow_by_area?goods_id=${goods_id}&terminal_id=${terminal_id}&type=${type}`;
        this.exportUrl = `/drug_flow/formal/export_flow_by_area?goods_id=${goods_id}&terminal_id=${terminal_id}&type=${type}`;
      }
    }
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
