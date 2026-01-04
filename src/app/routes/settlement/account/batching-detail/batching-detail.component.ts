import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { deepGet } from '../../../../utils/utils-function';
@Component({
  selector: 'app-settlement-account-batching-detail',
  templateUrl: './batching-detail.component.html',
})
export class SettlementAccountBatchingDetailComponent extends TableBasis implements OnInit {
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
    { title: '销售申请单号', index: 'id', render: 'sale_request_id' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    const { goods_id } = this.record;
    const creator_id = deepGet(this.record, 'sale_record.creator_id');
    const promoter_id = deepGet(this.record, 'sale_record.promoter_id');
    if (this.path === 'promoter') {
      this.url = `/drug_flow/formal/get_batch_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&promoter_id=${promoter_id}`;
      this.exportUrl = `/drug_flow/formal/export_batch_flow_by_area?creator_id=${creator_id}&goods_id=${goods_id}&promoter_id=${promoter_id}`;
    } else if (this.path === 'terminal') {
      const { terminal_id, creator_id } = this.record;
      this.url = `/drug_flow/formal/get_batch_flow_by_area?terminal_id=${terminal_id}&goods_id=${goods_id}&creator_id=${creator_id}`;
      this.exportUrl = `/drug_flow/formal/export_batch_flow_by_area?terminal_id=${terminal_id}&goods_id=${goods_id}&creator_id=${creator_id}`;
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
