import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { FlowSalesBatchVerifyComponent } from '../batch-verify/batch-verify.component';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-flow-sales-list',
  templateUrl: './list.component.html',
})
export class FlowSalesListComponent extends TableBasis
  implements OnInit {
  url: string = `/comp_flow_month/list`;
  exportUrl: string = '/comp_flow_month/export';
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
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' },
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
      is_verify: {
        type: 'string',
        title: '商务核实状态',
        enum: [
          { label: '已核实', value: 1 },
          { label: '未核实', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择商务核实状态'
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
      big_type: {
        type: 'string',
        title: '一级分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择一级分类',
          allowClear: true,
        }
      },
      type_id: {
        type: 'string',
        title: '二级分类',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择二级分类',
          allowClear: true,
        }
      },
      sale_date_from: {
        type: 'string',
        title: '销售日期',
        ui: {
          widget: 'date',
          end: 'sale_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      sale_date_to: {
        type: 'string',
        title: '销售日期',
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
      title: '终端名称',
      index: 'terminal_name',
      render: 'terminal_name',
    },

    { title: '一级分类', index: 'big_type' },
    { title: '二级分类', index: 'type_name' },
    { title: '三级分类', index: 'category_name' },
    { title: '终端省市区', index: 'region', render: 'region' },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
    },
    { title: '货品规格', index: 'goods_spec' },
    { title: '销售批号', index: 'goods_batch' },
    { title: '销售单价', index: 'sale_price' },
    {
      title: '销售数量', index: 'sale_number',
      key: 'sale_number',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '销售金额', index: 'sale_total_price',
      key: 'sale_total_price',
      statistical: { type: 'sum', currency: false },
    },
    { title: '销售时间', index: 'sale_date' },
    { title: '流向导入时间', index: 'created_at' },
    { title: '商务核实状态', index: 'verify_status' },
  ];

  constructor(private _flowService: FlowService, private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 是否禁用 按条件全部核实按钮
   * @returns {boolean}
   */
  get isDisabledVerifyOfQuery(): boolean {
    return Object.keys(this.exportParams).length < 3 || this.st.total > 500 || this.st.total < 1;
  }

  /**
   * 批量核实流向
   */
  batchVerify(): void {
    this.modal
      .create(
        FlowSalesBatchVerifyComponent,
        {
          ids: this.selectedRows.map(m => m.id),
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 按条件全部核实
   */
  queryAllVerify(): void {
    if (this.st.total > 500) {
      this.errorService.message.info('单次核实不能超500条');
      return;
    }
    this.modal
      .create(
        FlowSalesBatchVerifyComponent,
        {
          queryParams: this.exportParams,
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }
  /**
    * 批量取消核实
    */
  batchCancelVerify(): void {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.cancelVerifyOfBatch(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**
   * 按条件取消核实
   */
  queryAllCancelVerify(): void {
    this._flowService.queryCancelVerify(this.exportParams).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteCompSaleMonth(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
