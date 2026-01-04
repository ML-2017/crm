import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { CourierService } from '../../../../service/courier.service';
import { join } from 'lodash';

@Component({
  selector: 'app-report-post-list',
  templateUrl: './list.component.html',
})
export class ReportPostListComponent extends TableBasis implements OnInit {
  url: string = '/report/express/list';
  exportUrl: string = '/report/express/export';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {placeholder: '请输入ID'}
      },
      company_id: {
        type: 'string',
        title: '快递公司',
        ui: {
          placeholder: '请选择快递公司',
          widget: 'select',
          showSearch: true,
          allowClear: true,
          asyncData: () => {
            return this._courierService.getCourierOptions();
          }
        }
      },
      express_no: {
        type: 'string',
        title: '快递单号',
        ui: {placeholder: '请输入快递单号'}
      },
      doc_type: {
        type: 'string',
        title: '文档类型',
        enum: this.cacheService.getNone('ddl')['POST.DOC_TYPE'],
        ui: {
          placeholder: '请选择文档类型',
          widget: 'select',
          showSearch: true,
          allowClear: true,
        }
      },
      creator_name: {
        type: 'string',
        title: '创建人名称',
        ui: {placeholder: '请输入创建人名称'}
      },
      creator_id: {
        type: 'string',
        title: '创建人ID',
        ui: {placeholder: '请输入创建人ID'}
      },
      create_date_from: {
        type: 'string',
        title: '创建日期起',
        ui: {widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD'}
      },
      create_date_to: {
        type: 'string',
        title: '创建日期止',
        ui: {widget: 'date', format: 'YYYY-MM-DD'}
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '快递公司', index: 'company', render: 'company',
      filter: {
        key: 'company_id ',
        menus: this.cacheService.getNone<any[]>('express_company').map((m) => {
          return {text: m.name, value: m.id};
        }),
        multiple: false,
      }
    },
    { title: '快递单号', index: 'express_no', filter: {type: 'keyword'} },
    { title: '客户', index: 'customer.name', render: 'customer', filter: {type: 'keyword', key: 'customer_name'} },
    { title: '邮寄日期', sort: true, index: 'mail_date' },
    { title: '收件人', index: 'receiver' },
    { title: '通知客户', index: 'customer_informed' },
    { title: '文档类型', index: 'doc_type_name', render: 'doc_type_name', 
      filter: {
        key: 'doc_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['POST.DOC_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '相关单据', index: 'info', render: 'info' },
    { title: '其他备注', index: 'dtl_memo', render: 'dtl_memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建时间', sort: true, index: 'created_at' },
  ];

  constructor(
    private _injector: Injector,
    private _courierService: CourierService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /**
   * 指定分割符分割数组
   * @param {any[]} items 需要处理的数组
   * @param {string} attrName 对象属性名
   * @returns {string}
   */
  joins(items: any[], attrName: string): string {
    const array: string[] = [];
    items.forEach((item) => {
      array.push(item[attrName]);
    });
    return join(array, ',');
  }
}
