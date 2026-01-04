import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { map } from 'rxjs/operators';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { UFService } from '../../../../service/uf.service';
import { filterSysCompany } from '../../../../utils/utils';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ObtainService } from '../../../../service/obtain.service';
import { NzMessageService } from 'ng-zorro-antd';

@Component({
  selector: 'app-obtain-Hkdlb-list',
  templateUrl: './list.component.html',
})
export class ObtainHkdlbListComponent extends TableBasis implements OnInit {
  url: string = '/jz/record-repay/list';
  exportUrl: string = '/jz/record-repay/export';
  // 部门数据
  deptData: any[] = [];
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      type: {
        type: 'string',
        title: '借支类别',
        enum: [{ label: '部门担保借支', value: 1 }, { label: '客户信用额度', value: 2 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择借支类别' }
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
      },
      user_name: {
        type: 'string',
        title: '区域经理',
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
      repayment_at_begin: {
        type: 'string',
        title: '还款日期',
        ui: {
          widget: 'date',
          end: 'repayment_at_end',
          format: 'YYYY-MM-DD',
        }
      },
      repayment_at_end: {
        type: 'string',
        title: '还款日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      }
    }
  };


  columns: STColumn[] = [
    { title: 'ID', index: 'rowno', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '100px', fixed: 'left', render: 'id' },
    { title: '销售申请单号', index: 'sale_request_id', render: 'sale_request_id' },
    {
      title: '借支类别',
      index: 'type',
      render: 'type',
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '业务员', index: 'operator', render: 'operator', },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '部门', index: 'dept', render: 'dept', },
    { title: '大部门', index: 'big_dept_name' },
    { title: '区域经理', index: 'manager', render: 'manager' },
    { title: '还款金额(元)', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '已还计息金额', index: 'repaid_interest_amount', key: 'repaid_interest_amount', statistical: { type: 'sum', currency: false } },
    { title: '还款日期', sort: true, index: 'repayment_at' },
    { title: '更新人', index: 'updater', render: 'updater' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
    this._ufService.deptSelect().subscribe((data: any[]) => {
      this.deptData = data;
    });
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/obtain/hkdlb', data.id], { queryParams: this.exportParams });
  }
  /**
* 销售申请
* @param {any} data 行数据
*/
  viewSaleRequest(data): void {
    this.router.navigate(['/marketing/salereq', data.sale_request_id], { queryParams: this.exportParams });
  }

}
