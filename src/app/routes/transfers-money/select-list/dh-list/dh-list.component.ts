import { Component, OnInit, AfterViewInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STChange } from '@delon/abc';
import { SFSchema, SFComponent } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { uniqBy, remove, merge } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';

@Component({
  selector: 'app-transfers-money-select-list-dh-list',
  templateUrl: './dh-list.component.html',
})
export class TransfersMoneySelectListDhListComponent extends TableBasis implements OnInit, AfterViewInit {
  url: string = '/transfer/dh_payment_select';
  data: any[] = [];

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
        },
      },
      // customer_name: {
      //   type: 'string',
      //   title: '业务员',
      //   ui: {
      //     placeholder: '请输入业务员名称',
      //   },
      // },
      // company_name: {
      //   type: 'string',
      //   title: '客户',
      //   ui: {
      //     placeholder: '请输入客户名称',
      //   },
      // },
      date_from: {
        type: 'string',
        title: '开始日期',
        ui: { widget: 'date', end: 'date_to', format: 'YYYY-MM-DD' },
      },
      date_to: {
        type: 'string',
        title: '结束日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
    }
  };

  @ViewChild('sf', { static: true }) sf: SFComponent;

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', sort: {default: 'descend'} },
    { title: '审核状态', render: 'status' },
    { title: '到款单号', index: 'cdkvouchid' },
    { title: '确认日期', index: 'ddate' },
    { title: '款项类型', index: 'ckxtype_name' },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    { title: '单位', index: 'delivery_company.name', render: 'company' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '核销金额', index: 'hx_money' },
    { title: '剩余可核销', index: '', format: (item) => `${(parseFloat(item.iqrmoney)-parseFloat(item.hx_money)).toFixed(3)}` },
    { title: '区域经理', index: 'manager', render: 'manager'},
    { title: '部门', index: 'dept.name', render: 'dept' },
  ];

  constructor(
    private _injector: Injector,
    private _transfersService: TransfersService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.scroll = {};
    this.STConfig.page = {front: true};
    this.STConfig.loading = true;
  }

  ngAfterViewInit(): void {
    this.getLists(this.sf.value);
  }

  /**
   * 列表查询
   * @param {any} params
   */
  getLists(params?: any): void {
    this._transfersService.dhPaymentSelect(merge({}, this.getParams(), params)).subscribe((res) => {
      this.STConfig.loading = false;
      if (res.code === 0) {
        this.data = res.data;
      }
    });
  }

  /**
   * 列表查询
   * @param {any} values
   * @returns {void}
   */
  search(value: any): void {
    this.getLists(value);
  }

  /**
   * 设置选中项
   * @returns {void}
   */
  setCheckedItem(): void {
    this.st._data.forEach((item) => {
      if (this.selectedRows.filter(v => v).map(m => m.id).includes(item.id)) {
        item.checked = true;
      }
    });
  }

  /**
   * 删除指定选中项
   * @param {any} item
   * @returns {void}
   */
  removeCheckedItem(item: any): void {
    remove(this.selectedRows, (o) => {
      return o.id == item.id;
    });
    this.st.load(this.st.pi);
  }

  /**
   * checkbox变化时回调，参数为当前所选清单
   * @param {Object} list
   */
  checkboxChange(list: STChange): void {
    if (list.type === 'checkbox') {
      this.selectedRows = uniqBy(this.selectedRows.concat(list.checkbox), (o) => {
        return o.id;
      });
      // 移除未勾选项
      this.st._data.filter(v => !v.checked).forEach((item) => {
        if (this.selectedRows.map(m => m.id).includes(item.id)) {
          remove(this.selectedRows, (v) => {
            return v.id == item.id;
          });
        }
      });
    }
    this.setCheckedItem();
  }
}
