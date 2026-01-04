import { Component, OnInit, ViewChild, Injector, TemplateRef } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { sum } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { HKHXService } from '../../../../service/hkhx.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-marketing-receipt-list',
  templateUrl: './list.component.html',
})
export class MarketingReceiptListComponent extends TableBasis implements OnInit {
  url: string = `/invoice/dtl/list`;
  exportUrl: string = '/invoice/dtl/export';
  downloadUrl: string = '/attach/batch-download';
  downloadParams = {
    uuids: []
  }
  searchSchema: SFSchema = {
    properties: {
      cdlcode: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' }
      },
      sale_request_id: {
        type: 'string',
        title: '手写单号',
        ui: { placeholder: '请输入手写单号' }
      },
      ccusname: {
        type: 'string',
        title: '单位名称',
        ui: { placeholder: '请输入单位名称' }
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      'dept_ids[]': {
        type: 'string',
        title: '销售部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择销售部门',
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
      cinfotypecode: {
        type: 'string',
        title: '发票号',
        ui: { placeholder: '请输入发票号' }
      },
      cinvcode: {
        type: 'string',
        title: '货品编码',
        ui: { placeholder: '请输入货品编码' }
      },
      cinvname: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' }
      },
      ddate_start: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_end' },
      },
      ddate_end: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_end' },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', width: '46px', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '发货日期', type: 'date', index: 'fhd.ddate', dateFormat: 'YYYY-MM-DD' },
    { title: '发货单号', index: 'fhd.cdlcode' },
    { title: '手写单号', index: 'fhd.sale_request_id' },
    { title: '发票号', index: 'invoice.cinfotypecode' },
    { title: '商业公司', index: 'fhd.company.name', render: "company" },
    { title: '业务员', index: 'fhd.operator.name', render: "operator" },
    { title: '销售部门', index: 'fhd.cdepname' },
    { title: '货品编码', index: 'fhd.cinvcode' },
    { title: '货品名称', index: 'fhd.cinvname' },
    { title: '货品规格', index: 'fhd.cinvstd' },
    { title: '单位', index: 'fhd.cinvm_unit' },
    { title: '数量', sort: true, index: 'iquantity' },
    { title: '报价', sort: true, index: 'iquotedprice' },
    { title: '含税单价', sort: true, index: 'itaxunitprice' },
    { title: '价税合计', index: 'imoney' },
    { title: '税额', index: 'itax' },
    { title: '无税金额', index: 'isum' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          iif: item => item.invoice.attach,
          text: '下载发票',
          click: (record) => {
            this.downloadInvoice(record)
          }
        },
      ]
    }



  ];

  constructor(
    private _ufservice: UFService,
    private _hkhxService: HKHXService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**下载发票 */
  downloadInvoice(item) {
    window.location.href = item.invoice.attach.download_path
  }

  // /** 选中的回调 */ 
  checkboxChange(item: any): void {
    if (item.type == "checkbox" && item.checkbox.length > 0) {
      this.downloadParams.uuids = []
      item.checkbox.forEach(ele => {
        if (ele.invoice && ele.invoice.attach) {
          this.downloadParams.uuids.push(
            ele.invoice.attach.uuid
          )
        }
      });
    } else if (item.type == "checkbox" && item.checkbox.length <= 0) {
      this.downloadParams.uuids = []
    }
  }
}
