import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
@Component({
  selector: 'app-marketing-salereq-order-occupancy-list',
  templateUrl: './order-occupancy-list.component.html',
})
export class MarketingSalereqOrderOccupancyListComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };
  columns: STColumn[] = [
    { title: '单号', index: 'sale_request_id' },
    { title: '批号', index: 'batch_no' },
    {
      title: '发货数量', index: 'quantity',
      key: 'quantity',
      statistical: { type: 'sum', currency: false },
    },
    { title: '状态', index: '_flow.status_name' },
    { title: '区域经理', render: 'creator' },
    { title: '部门名称', render: 'dept' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/goods/stock/order_usage?material_id=${this.record.material_id}&storehouse_id=${this.record.storehouse_id}
    &vbatchcode=${this.record.vbatchcode}&vfree5=${this.record.vfree5}&sys_company_id=${this.record.sys_company_id}`
  }

  // 本单占用的，则当行数据全部显示为蓝色
  rowClassName = (record: STData, index) => {
    let color = '';
    if (record.sale_request_id == this.record.sale_request_id) {
      color = 'blue-00bbff';
    }
    return index % 2 === 0 ? color : `${color} even`;
  };

  /**关闭 */
  close() {
    this.nzmodal.close();
  }
}
