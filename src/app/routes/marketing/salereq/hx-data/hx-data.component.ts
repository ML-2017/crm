import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from './../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SFSchema } from '@delon/form';

@Component({
  selector: 'app-terminal-manage-detail',
  templateUrl: './hx-data.component.html',
  styleUrls: ['./hx-data.component.less'],
})
export class MarketingSalereqHxDataComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  /** 销售明细 */
  url: string = null;
  searchSchema: SFSchema = {
    properties: {}
  };
  /** 货款 */
  dtlColumns: any[] = [
    { title: '发货日期', index: 'ddate' },
    { title: '手写单号', index: 'sale_request_id' },
    {
      title: '付款方式', index: 'payment_type_name',
      filter: {
        key: 'payment_types[]',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.PAYMENT_TYPE'], 'label', 'value'),
        multiple: true,
      }
    },
    { title: '货品编号', index: 'cinvcode' },
    { title: '货品名称', index: 'cinvname' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '单位', index: 'cinvm_unit' },
    { title: '批号', index: 'cbatch' },
    { title: '数量', index: 'iquantity' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '价税合计', index: 'isum' },
    {
      title: '借支单号', index: 'jz_id',
      filter: {
        key: 'is_jz',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '借支类别', index: 'jz_type_name' },
    { title: '累计还款金额', index: 'jz_amount_repaid' },
    {
      title: '欠款金额', index: 'jz_qiankuan',
      filter: {
        key: 'search_jz_qiankuan',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '区域经理', index: 'manager.name', },
    { title: '部门', index: 'dept.name', },
  ];
  constructor(
    private _injector: Injector,
    private modalRef: NzModalRef,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.url = (`/uf/sync/fhd/list_by_delivery_company?delivery_company_id=${this.record.delivery_company_id}`);
    }
  }
  close() {
    this.modalRef.destroy();
  }
}
