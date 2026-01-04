import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-flow-two-flow-detail',
  templateUrl: './list.component.html',
})
export class FlowMultImportTwoFlowDetailComponent extends TableBasis implements OnInit {
  url: string = `/alias/flow_record/getImportList`;
  /** 主单数据 */
  record: any;

  searchSchema: SFSchema = {};

  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'link' },
    { title: '区域经理', index: 'flow_level' },
    { title: '业务员', index: 'manager_name' },
    { title: '商业公司', index: 'company' },
    { title: '销售申请单', index: 'sale_request_no' },
    { title: '发货单', index: 'fhd_no' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    { title: '货品单位', index: 'goods_unit' },
    { title: '生产厂家', index: 'manufacturer' },
    { title: '销售数量', index: 'sale_number' },
    { title: '销售日期', index: 'sale_date' },
    { title: '导入日期', index: 'created_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
  ];

  constructor(private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}
}
