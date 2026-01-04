import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { FlowMultImportTwoFlowDetailComponent } from '../two-flow-detail/list.component';

@Component({
  selector: 'app-flow-mult-import-list',
  templateUrl: './list.component.html',
})
export class FlowMultImportListComponent extends TableBasis implements OnInit {
  url: string = `/alias/flow_record/getSecondImportList`;
  exportUrl: string = '/alias/flow_record/export_second';

  searchSchema: SFSchema = {
    properties: {
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: {placeholder: '请输入商业公司'}
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {placeholder: '请输入终端名称'}
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {placeholder: '请输入货品名称'}
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: {placeholder: '请输入区域经理'}
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: {placeholder: '请输入业务员'}
      },
      sale_request_no: {
        type: 'string',
        title: '销售申请单',
        ui: {placeholder: '请输入销售申请单'}
      },
    }
  };
  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'link' },
    { title: '流向等级', index: 'flow_level' },
    { title: '区域经理', index: 'manager_name' },
    { title: '部门名称', index: 'dept_name' },
    { title: '业务员', index: 'customer_name' },
    { title: '商业公司', index: 'company' },
    { title: '二级商业公司', index: 'second_company_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    { title: '货品单位', index: 'goods_unit' },
    { title: '生产厂家', index: 'manufacturer' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售数量', index: 'sale_number' },
    { title: '二级流向已导入', index: 'second_sale_number', render: 'secondSaleNumber'},
    { title: '导入日期', index: 'created_at' },
    { title: '发货单号', index: 'fhd_no' },
    { title: '销售申请单', index: 'sale_request_no' },
    {
      title: '操作',
      width: '0',
      fixed: 'right',
      acl: {
        ability: ['flow_record.mult-import']
      },
      buttons: [
        {
          text: '导入',
          iif: (item) => item._auth.import,
          click: (record) => {
            this.importFile(record.id);
          }
        },
      ]
    },
  ];

  constructor(
    private _flowService: FlowService,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {}

  /**
   * 二级流向已导入
   * @param {any} row
   */
  viewSecondSaleNumber(row): void {
    this.modal.create(FlowMultImportTwoFlowDetailComponent, {
      row,
      params: {
        type: 3,
        is_my: 0,
        flow_record_id: row.id,
      },
    }, {size: 'xl'}).subscribe();
  }

  /**
   * 导入
   * @param {number} id 对应导入记录ID
   */
  importFile(id: number): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '多级流向',
        name: 'files[]',
        multiple: true,
        limit: 10,
        tempUrl: '/alias/flow_record/downloadTpl',
        fileName: '多级流向模板.xlsx',
        url: `/alias/second_delivery_company/import?flow_record_id=${id}`,
      }, {size: 'sm'}).subscribe(() => this.reload());
  }

  twoImportFile(id: number): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '二级流向',
        name: 'files[]',
        multiple: true,
        limit: 10,
        tempUrl: '/alias/flow_record/downloadTpl',
        fileName: '多级流向模板.xlsx',
        url: `/alias/second_delivery_company/import?is_second_company_import=${id}`,
      }, {size: 'sm'}).subscribe(() => this.reload());
  }
}
