import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STChange } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { uniqBy, remove, merge } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { TransfersService } from '../../../../service/transfers.service';

@Component({
  selector: 'app-transfers-money-select-list-qc-list',
  templateUrl: './qc-list.component.html',
})
export class TransfersMoneySelectListQcListComponent extends TableBasis implements OnInit {
  url: string = '/transfer/qc_payment_select';
  data: any[] = [];

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '行号',
        ui: {
          placeholder: '请输入行号',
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

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left', sort: {default: 'descend'} },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    { title: '客户', index: 'delivery_company.name', render: 'delivery_company' },
    { title: '类型', index: 'type_name' },
    { title: '账款余额', index: 'zk_money', iif: () => this.listQueryParams.kx_type == 1 },
    { title: '保证金', index: 'bzj_money', iif: () => this.listQueryParams.kx_type == 2 },
    { title: '状态', index: 'status_name' },
  ];

  constructor(
    private _injector: Injector,
    private _transfersService: TransfersService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.page = {front: true};
    this.STConfig.loading = true;
    this.STConfig.scroll = {};
    this.getLists();
  }

  /**
   * 列表查询
   * @param {any} params
   */
  getLists(params?: any): void {
    this._transfersService.qcPaymentSelect(merge({}, this.getParams(), params)).subscribe((res) => {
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
