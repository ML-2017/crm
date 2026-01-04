import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-report-saleRecordDetail-list',
  templateUrl: './list.component.html',
  styleUrls: ['../salerecord-detail.less'],
})
export class ReportSaleRecordDetailListComponent extends TableBasis implements OnInit {
  url: string = '/report/sale_record_dtl/list';
  exportUrl: string = '/report/sale_record_dtl/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' }
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司'
        },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      terminal_name: {
        type: 'string',
        title: '终端',
        ui: { placeholder: '请输入终端' }
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请输入货品ID' }
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: { placeholder: '请输入货品名称' }
      },
      goods_spec: {
        type: 'string',
        title: '规格',
        ui: { placeholder: '请输入货品规格' }
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id == 1).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          widget: 'select',
          placeholder: '请选择流程步骤',
          allowClear: true,
          mode: 'multiple',
        }
      },
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: { placeholder: '请输入推广人ID' }
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人名称' }
      },
      payee_name: {
        type: 'string',
        title: '收款人',
        ui: { placeholder: '请输入收款人名称' }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: false,
          defaultExpandedKeys: [1, 27, 38, 56, 99, 172, 304],
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理(创建人)',
        }
      },
      customer_type: {
        type: 'string',
        title: '客户类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择客户类型',
        }
      },
      customer_pattern: {
        type: 'string',
        title: '客户模式',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_PATTERN'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择客户模式',
        }
      },
      'region[]': {
        type: 'string',
        title: '开户所在地',
        enum: this.cacheService.getNone('district'),
        ui: {
          widget: 'cascader',
          placeholder: '请选择开户所在地',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        }
      },
      payee_type: {
        type: 'string',
        title: '收款人类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择收款人类型',
        }
      },
      is_company: {
        type: 'string',
        title: '是否公司',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否公司',
        }
      },
      ticket_price: {
        type: 'string',
        title: '出票价',
        ui: { placeholder: '请输入出票价' },
      },
      update_date_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'update_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      update_date_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };
  columns: STColumn[] = [
    {
      title: '备案单号',
      index: 'sale_record_id',
      type: 'link',
      sort: { default: 'descend' },
      width: '90px',
      fixed: 'left',
      click: (record) => {
        this.router.navigate(['/marketing/salerecord', record.sale_record_id]);
      }
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '细单编号', index: 'id', width: '80px', fixed: 'left' },
    { title: '部门', index: 'dept_name' },
    { title: '区域经理', index: 'creator_name' },
    { title: '业务员', index: 'customer_name' },
    {
      title: '实际推广人',
      index: 'promoter_name',
      format: (item) => `<span class="pr-xs gray-400">${item.promoter_id}</span> ${item.promoter_name}`
    },
    { title: '收款人', index: 'payees', render: 'payees', className: 'payees' },
    { title: '配送公司', index: 'delivery_company_name', render: 'company' },
    { title: '终端', index: 'terminals', render: 'terminals' },
    { title: '货品名称', index: 'goods_name', format: (item) => `<span class="pr-xs gray-400">${item.goods_id}</span> ${item.goods_name}` },
    { title: '规格', index: 'goods_type' },
    { title: '出票价', sort: true, index: 'ticket_price' },
    { title: '与客户JS价', sort: true, index: 'deal_price' },
    { title: '一级推广供价', index: 'price_1' },
    { title: '二级推广供价', index: 'price_2' },
    { title: '协议编码', index: 'code' },
    { title: '生效日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'code_begin_date' },
    { title: '到期日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'code_end_date' },
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
