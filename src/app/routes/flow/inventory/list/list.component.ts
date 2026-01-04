import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-flow-inventory-list',
  templateUrl: './list.component.html',
})
export class FlowInventoryListComponent extends TableBasis
  implements OnInit {
  url: string = `/comp_inventory_month/list`;
  exportUrl: string = '/comp_inventory_month/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      business_date: {
        type: 'string',
        title: '业务月份',
        ui: {
          widget: 'date',
          mode: 'month',
          format: 'YYYY-MM',
        }
      },
      person_name: {
        type: 'string',
        title: '商务负责人',
        ui: { placeholder: '请输入商务负责人' },
      },
      source: {
        type: 'string',
        title: '采集供应商',
        enum: this.cacheService.getNone('ddl')['DELIVERY_SYNC_SOURCE'],
        ui: {
          placeholder: '请选择采集供应商',
          widget: 'select',
          allowClear: true,
        },
      },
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
      inventory_date_from: {
        type: 'string',
        title: '库存日期',
        ui: {
          widget: 'date',
          end: 'inventory_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      inventory_date_to: {
        type: 'string',
        title: '库存日期',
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
    { title: '业务月', index: 'business_date' },
    { title: '商业负责人', index: 'person_name', render: 'person_name' },
    { title: '采集供应商', index: 'delivery_company_manager.source_name' },
    {
      title: '商业名称',
      index: 'delivery_company',
      render: 'delivery_company',
    },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
    },
    { title: '货品规格', index: 'goods_spec' },
    { title: '销售批号', index: 'goods_batch' },
    { title: '库存数量', index: 'inventory' },
    { title: '库存时间', index: 'inventory_date' },
    { title: '流向导入时间', index: 'created_at' },
  ];

  constructor(private _flowService: FlowService, private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteCompStockMonth(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
