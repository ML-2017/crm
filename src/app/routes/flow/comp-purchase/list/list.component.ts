import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';

@Component({
  selector: 'app-flow-business-connection-list',
  templateUrl: './list.component.html',
})
export class FlowCompPurchaseListComponent extends TableBasis
  implements OnInit {
  url: string = `/comp_purchase/list`;
  exportUrl: string = '/comp_purchase/export';

  searchSchema: SFSchema = {
    properties: {
      delivery_company_id: {
        type: 'string',
        title: '商业公司ID',
        ui: { placeholder: '请输入商业公司ID' },
      },
      delivery_company_name: {
        type: 'string',
        title: '商业名称',
        ui: { placeholder: '请输入商业名称' },
      },
      supplier: {
        type: 'string',
        title: '供货公司名称',
        ui: { placeholder: '请输入供货公司名称' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_spec: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      goods_batch: {
        type: 'string',
        title: '货品批号',
        ui: { placeholder: '请输入货品批号' },
      },
      purchase_date_from: {
        type: 'string',
        title: '购进时间',
        ui: {
          widget: 'date',
          end: 'purchase_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      purchase_date_to: {
        type: 'string',
        title: '购进时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      create_at_from: {
        type: 'string',
        title: '导入时间',
        ui: {
          widget: 'date',
          end: 'create_at_to',
          format: 'YYYY-MM-DD',
        },
      },
      create_at_to: {
        type: 'string',
        title: '导入时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', type: 'link' },
    {
      title: '商业名称',
      index: 'delivery_company',
      render: 'delivery_company',
      filter: {
        key: 'delivery_company_name',
        type: 'keyword',
      },
    },
    {
      title: '供货公司名称',
      index: 'supplier',
      filter: {
        key: 'supplier',
        type: 'keyword',
      },
    },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
      filter: {
        key: 'goods_name',
        type: 'keyword',
      },
    },
    { title: '货品规格', index: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    {
      title: '采购数量', index: 'pur_num',
      key: 'pur_num',
      statistical: { type: 'sum', currency: false },
    },
    { title: '采购单价', index: 'pur_price' },
    { title: '购进时间', index: 'purchase_date' },
    { title: '导入时间', index: 'created_at' },
  ];

  constructor(private _flowService: FlowService, private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteCompPurchase(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
