import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-report-sendout-list',
  templateUrl: './list.component.html',
})
export class ReportSendoutListComponent extends TableBasis implements OnInit {
  url: string = null;

  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请单单号',
        ui: {placeholder: '请输入销售申请单单号', spanLabelFixed: 120 },
      }
    }
  };

  columns: STColumn[] = [
    { title: '#', sort: {default: 'descend'}, index: 'autoid', width: '100px' },
    { title: '经办人', index: 'cstname', width: '100px' },
    { title: '开票日期', sort: true, index: 'ddate', width: '100px' },
    { title: '发货单号', index: 'cdlcode', width: '100px' },
    { title: '客户简称', index: 'ccusname', width: '280px' },
    { title: '业务员', index: 'cpersonname', width: '100px' },
    { title: '销售部门', index: 'cdepname', width: '100px' },
    { title: '是否随货同行', index: 'invoice_follow', width: '100px' },
    {
      title: '销售申请单号',
      index: 'sale_request_code',
      type: 'link',
      width: '120px',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.sale_request_code]);
      }
    },
    { title: '仓库名称', index: 'cwhname', width: '100px' },
    { title: '存货编码', index: 'cinvcode', width: '100px' },
    { title: '存货名称[货品ID]', index: 'cinvname', format: item => `${item.cinvname}[${item.goods_id ? item.goods_id : ''}]`, width: '300px' },
    { title: '规格型号', index: 'cinvstd', width: '200px' },
    { title: '单位', index: 'cinvm_unit', width: '100px' },
    { title: '数量', sort: true, index: 'iquantity', width: '100px' },
    { title: '报价', sort: true, index: 'iquotedprice', width: '100px' },
    { title: '含税单价', sort: true, index: 'itaxunitprice', width: '100px' },
    { title: '无税金额', sort: true, index: 'imoney', width: '100px' },
    { title: '税额', index: 'itax', width: '100px' },
    { title: '价税合计', sort: true, index: 'isum', width: '100px' },
    { title: '折扣额', sort: true, index: 'idiscount', width: '100px' },
    { title: '折后金额', sort: true, index: 'isumdis', width: '100px' },
    { title: '赠送数量', sort: true, index: 'zssl', width: '100px' },
    { title: '批号', index: 'cbatch', width: '100px' },
    { title: '小号', index: 's_batch', width: '100px' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ISConfig.placeholder = '请输入销售申请单号';
    this.STConfig.page.show = false;
  }

  /** 重写模糊搜索 */
  inputSearch(item: {value: string, type: 'refurbish'|'search'}): void {
    if (item.type === 'search' && item.value) {
      this.url = '/uf/fhd/get';
      this.reload();
      this.params = Object.assign(this.params, {sale_request_id: item.value});
    } else if (item.type === 'refurbish') {
      this.params = {};
      this.reload();
      this.st.reset();
    }
  }
}
