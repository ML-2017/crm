import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzMessageService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-bond-accounts-detail-list',
  templateUrl: './list.component.html',
})
export class BondAccountsDetailListComponent extends TableBasis implements OnInit {
  url: string = '/bond/tz/list';
  exportUrl: string = '/bond/tz/export';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
        }
      },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BOND.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择类型',
          allowClear: true,
        },
      },
      source: {
        type: 'string',
        title: '来源',
        enum: this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'],
        ui: {
          widget: 'select',
          placeholder: '请选择来源',
          allowClear: true,
        },
      },
      source_id: {
        type: 'string',
        title: '来源单号',
        ui: {
          placeholder: '请输入来源单号',
        },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      customer: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员名称'
        },
      },
      company: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司名称'
        },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: {
          placeholder: '请输入货品ID',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', width: '60px' },
    { title: '交易日期', index: 'deal_time', width: '100px', fixed: 'left' },
    {
      title: '来源', index: 'source_type', width: '80px', fixed: 'left',
      format: (item) => {
        return this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'].filter((v) => v.value == item.source_type)[0].label;
      },
      filter: {
        key: 'source',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'], 'label', 'value'),
      },
    },
    {
      title: '类型', index: 'type', width: '80px', fixed: 'left',
      format: (item) => {
        return this.cacheService.getNone('ddl')['BOND.TYPE'].filter((v) => v.value == item.type)[0].label;
      },
      filter: {
        key: 'type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.TYPE'], 'label', 'value'),
      },
    },
    {
      title: '所属公司', index: 'bond.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '部门', index: 'dept_name', render: 'dept', renderTitle: 'dept' },
    { title: '区域经理', index: 'manager_name', render: 'manager', filter: { type: 'keyword', key: 'manager' } },
    { title: '业务员', index: 'operator_name', render: 'operator_name', filter: { type: 'keyword', key: 'customer' } },
    { title: '配送公司', index: 'delivery_company_name', render: 'company', filter: { type: 'keyword', key: 'company' } },
    { title: '保证金金额', index: 'use_bond', key: 'use_bond', statistical: { type: 'sum', currency: false } },
    { title: '收取金额', index: 'hx_money', key: 'hx_money', statistical: { type: 'sum', currency: false } },
    {
      title: '来源单号', index: 'source_id', filter: { type: 'keyword', key: 'source_id' }, type: 'link',
      click: (item) => {
        // 2->销售申请 3->销售申请 4->保证金退款 5->保证金转货款 6->承兑认款明细 8->电汇认款明细 12->SG认款 13->SG转款 14->SG退款
        switch (item.source_type) {
          case 2:
            this.router.navigate(['/marketing/salereq', item.source_id]);
            break;
          case 3:
            this.router.navigate(['/marketing/salereq', item.source_id]);
            break;
          case 4:
            this.router.navigate(['/transfers/refundmment-bail', item.source_id]);
            break;
          case 5:
            this.router.navigate(['/transfers/margin-turn-money', item.source_id]);
            break;
          case 6:
            this.router.navigateByUrl(`/recognition/honorcheckitem?id=${item.source_id}`);
            break;
          case 8:
            this.router.navigateByUrl(`/recognition/paymentconfirmlist?rowno=${item.source_id}`);
            break;
          case 9:
            this.router.navigateByUrl(`/transfers/money-turn-margin/${item.source_id}`);
            break;
          case 10:
            this.router.navigateByUrl(`/transfers/customer-payment/${item.source_id}`);
            break;
          case 11:
            this.router.navigateByUrl(`/transfers/transfer-payment/${item.source_id}`);
            break;
          case 12:
            this.router.navigate(['/sg-recognition/affirm-fund-list'], { queryParams: { id: item.source_id, pi: 1 } });
            break;
          case 13:
            this.router.navigate(['/sg-recognition/sg-transfer-apply', item.source_id]);
            break;
          case 14:
            this.router.navigate(['/sg-recognition/sg-refund-apply', item.source_id]);
            break;
          case 15:
            this.router.navigate(['/sg-recognition/sg-transfer-apply', item.source_id]);
            break;
          default:
            this.msg.info('不是有效单号');
            break;
        }
      },
    },
    { title: '审批状态', index: '_flow.status_name' },
    { title: '货品', index: 'goods_name', render: 'goods', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '货品规格', index: 'goods_type' },
    { title: '盒数', index: 'iquantity', key: 'iquantity', statistical: { type: 'sum', currency: false } },
    { title: '单价', index: 'iquotedprice' },
    { title: 'JS价', index: 'js_price' },
    { title: '价税合计', index: 'isum', key: 'isum', statistical: { type: 'sum', currency: false } },
    { title: '可退金额', index: 'return_money', key: 'return_money', statistical: { type: 'sum', currency: false } },
    { title: '归还日期', index: 'borrow_return_time', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '回款日期', index: 'hx_time', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
  ];

  constructor(
    private _injector: Injector,
    public msg: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.countFiexdW(this.columns);
  }

  add(): void {
    // this.modal
    //   .createStatic(FormEditComponent, { i: { id: 0 } })
    //   .subscribe(() => this.st.reload());
  }

}
