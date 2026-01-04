import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-flow-sales-flow-list',
  templateUrl: './list.component.html',
})
export class FlowSalesFlowListComponent extends TableBasis implements OnInit {
  url: string = `/alias/flow_record/verify/list`;
  exportUrl: string = '/alias/flow_record/verify/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      flow_record_id: {
        type: 'string',
        title: '原始流向ID',
        ui: { placeholder: '请输入原始流向ID' },
      },
      flow_level: {
        type: 'string',
        title: '流向等级',
        enum: this.cacheService.getNone('ddl')['FLOW_LEVEL'],
        ui: {
          placeholder: '请选择流向等级',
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
      origin_delivery_company_name: {
        type: 'string',
        title: '配送商业名称',
        ui: { placeholder: '请输入配送商业名称' },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' },
      },
      big_type: {
        type: 'string',
        title: '一级分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'],
        ui: {
          placeholder: '请选择一级分类',
          widget: 'select',
          allowClear: true,
        },
      },
      type: {
        type: 'string',
        title: '二级分类',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
        ui: {
          placeholder: '请选择二级分类',
          widget: 'select',
          allowClear: true,
        },
      },
      category_id: {
        type: 'string',
        title: '三级分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'],
        ui: {
          widget: 'select',
          placeholder: '请选择三级分类',
          allowClear: true,
        },
      },
      property_id: {
        type: 'string',
        title: '终端性质',
        enum: this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'],
        ui: {
          widget: 'select',
          placeholder: '请选择终端性质',
          allowClear: true,
        },
      },
      province_id: {
        type: 'string',
        title: '终端省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择终端省份',
          allowClear: true,
        },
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
        title: '销售批号',
        ui: { placeholder: '请输入销售批号' },
      },
      delivery_date_from: {
        type: 'string',
        title: '销售时间',
        ui: {
          widget: 'date',
          end: 'delivery_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      delivery_date_to: {
        type: 'string',
        title: '销售时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      import_time_from: {
        type: 'string',
        title: '流向导入时间',
        ui: {
          widget: 'date',
          end: 'import_time_to',
          format: 'YYYY-MM',
        },
      },
      import_time_to: {
        type: 'string',
        title: '流向导入时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM',
        },
      },
      sale_month: {
        type: 'string',
        title: '销售月份',
        ui: {
          widget: 'date',
          mode: 'month',
          format: 'YYYY-MM',
          placeholder: '请选择销售月份',
        },
      },
      create_at_from: {
        type: 'string',
        title: '核实时间',
        ui: {
          widget: 'date',
          end: 'create_at_to',
          format: 'YYYY-MM-DD',
        },
      },
      create_at_to: {
        type: 'string',
        title: '核实时间',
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
      title: '原始流向ID',
      index: 'flow_record_id',
      filter: {
        type: 'keyword',
      },
    },
    {
      title: '流向等级',
      index: 'flow_level',
      filter: {
        key: 'flow_level',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['FLOW_LEVEL'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '商业名称',
      index: 'company',
      render: 'company',
      filter: {
        key: 'delivery_company_name',
        type: 'keyword',
      },
    },
    {
      title: '配送商业名称',
      index: 'origin_company',
    },
    {
      title: '终端名称',
      index: 'terminal_name',
      render: 'terminal',
      filter: {
        type: 'keyword',
      },
    },
    {
      title: '一级分类',
      index: 'terminal_big_type_name',
      filter: {
        key: 'big_type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '二级分类',
      index: 'terminal_type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '三级分类',
      index: 'terminal_category_name',
      filter: {
        key: 'category_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '终端性质',
      index: 'terminal_property_name',
      filter: {
        key: 'property_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'],
          'label',
          'value',
        ),
      },
    },
    {
      title: '终端等级',
      index: 'terminal_level_name',
      filter: {
        key: 'level_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
          'label',
          'value',
        ),
      },
    },
    { title: '终端省市区', index: 'province_name', render: 'region' },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
      filter: {
        type: 'keyword',
      },
    },
    { title: '货品规格', index: 'goods_spec' },
    { title: '销售批号', index: 'goods_batch' },
    { title: '销售单价', index: 'sale_price' },
    {
      title: '销售数量', index: 'sale_number',
      key: 'sale_number',
      statistical: { type: 'sum', currency: false }
    },
    {
      title: '销售金额', index: 'sale_total_price',
      key: 'sale_total_price',
      statistical: { type: 'sum', currency: false },
    },
    { title: '销售时间', index: 'sale_date' },
    { title: '流向导入时间', index: 'import_time' },
    { title: '销售月份', index: 'sale_month' },
    { title: '核实时间', index: 'created_at' },
    { title: '核实人', index: 'verifier', render: 'verifier' },
  ];

  constructor(private _flowService: FlowService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void { }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteVerify(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
