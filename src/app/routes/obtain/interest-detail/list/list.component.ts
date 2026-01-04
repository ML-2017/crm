import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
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
  selector: 'app-obtain-interest-detail-list',
  templateUrl: './list.component.html',
})
export class ObtainInterestDetailListComponent extends TableBasis implements OnInit {
  url: string = '/jz/interest-accrual/dtl/list';
  exportUrl: string = '/jz/interest-accrual/dtl/export';
  // 部门数据
  deptData: any[] = [];
  searchSchema: SFSchema = {
    properties: {
      y_m: {
        type: 'string',
        title: '计息月份',
        ui: { widget: 'date', format: 'YYYY-MM' },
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
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '单位名称',
      },
      interest_type: {
        type: 'string',
        title: '类型',
        enum: [{ label: '未还部分', value: 1 }, { label: '超期归还', value: 2 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择类型' }
      },
      record_id: {
        type: 'string',
        title: '借支单号',
        ui: { placeholder: '请输入借支单号' },
      },
      type: {
        type: 'string',
        title: '借支类别',
        enum: [{ label: '部门担保借支', value: 1 }, { label: '客户信用额度', value: 2 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择借支类别' }
      },
      repay_id: {
        type: 'string',
        title: '还款单号',
        ui: { placeholder: '请输入还款单号' },
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: '所属公司', index: 'record.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '年度', index: 'interestAccrual.y_m' },
    { title: '开始日期', index: 'interestAccrual.start_at' },
    { title: '结束日期', index: 'interestAccrual.end_at' },
    { title: '计算人', index: 'interestAccrual.jx_user.name' },
    { title: '计算日期', index: 'interestAccrual.jx_at' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '大部门', index: 'record.big_dept_name' },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '类型', index: 'interest_type_text' },
    { title: '销售申请单号', index: 'sale_request.id' },
    { title: '付款方式', index: 'sale_request.payment_type_name' },
    { title: '借支单号', index: 'record_id' },
    { title: '借支金额（元）', index: 'record.amount', key: 'record.amount', statistical: { type: 'sum', currency: false } },
    { title: '借支类别', index: 'record.type_name' },
    { title: '回款周期', index: 'record.memo' },
    { title: '借支日期', index: 'record.start_at' },
    { title: '计划还款日期', index: 'record.plan_repayment_at' },
    { title: '还款单号', index: 'repay_id' },
    { title: '还款日期', index: 'repayment_at' },
    { title: '还款金额（元）', index: 'recordRepay.amount', key: 'recordRepay.amount', statistical: { type: 'sum', currency: false } },
    { title: '已还计息金额', index: 'repaid_interest_amount', key: 'repaid_interest_amount', statistical: { type: 'sum', currency: false } },
    { title: '账面计息金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '实际计息金额', index: 'interest_amount', key: 'interest_amount', statistical: { type: 'sum', currency: false } },
    { title: '计息天数', index: 'days', key: 'days', statistical: { type: 'sum', currency: false } },
    { title: '利率', index: 'rate' },
    { title: '利息', index: 'interest', key: 'interest', statistical: { type: 'sum', currency: false } },
    { title: '分配免息额度', index: 'interest_free_amount', key: 'interest_free_amount', statistical: { type: 'sum', currency: false } },
    { title: '免息额度利息', index: 'interest_free_interest' },
    { title: '最终利息', index: 'final_interest' },
    { title: '计息类型', index: 'interest_way_type_name', render: 'interest_way_type_name' },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
  }
}
