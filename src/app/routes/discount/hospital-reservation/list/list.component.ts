import { Component, OnInit, Injector } from '@angular/core';
import { DiscountService } from '../../../../service/discount.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-discount-hospital-reservation-list',
  templateUrl: './list.component.html',
})
export class DiscountHospitalReservationListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/dtl/report/list';

  exportUrl: string = '/ticket_discount/dtl/report/export';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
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
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        },
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: {
          placeholder: '请输入推广人名称',
        },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        },
      },
      cbatch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
        },
      },
      type: {
        type: 'string',
        title: '子表类型',
        enum: this.cacheService.getNone('ddl')['TICKET_DISCOUNT.DTL.TYPE'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择子表类型' }
      },
      data_id: {
        type: 'string',
        title: '子表单号',
        ui: {
          placeholder: '请输入子表单号',
        },
      },
      effect_at_from: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date', end: 'effect_at_to', format: 'YYYY-MM-DD' },
      },
      effect_at_to: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
    },
    // {
    //   title: '所属公司ID',
    //   index: 'ticket_discount.sys_company.id',
    // },
    {
      title: '所属公司',
      index: 'ticket_discount.sys_company.name',
    },
    {
      title: '部门ID',
      index: 'ticket_discount.dept.id',
    },
    {
      title: '部门名称',
      index: 'ticket_discount.dept.name',
    },
    {
      title: '客户ID',
      index: 'ticket_discount.customer.id',
    },
    {
      title: '客户',
      index: 'ticket_discount.customer.name',
    },
    {
      title: '推广人ID',
      index: 'ticket_discount.promoter.id',
    },
    {
      title: '推广人',
      index: 'ticket_discount.promoter.name',
    },
    {
      title: '配送公司ID',
      index: 'ticket_discount.company.id',
    },
    {
      title: '配送公司',
      index: 'ticket_discount.company.name',
    },
    // {
    //   title: '发货单号',
    //   index: 'ticket_discount.fhd.cdlcode',
    // },
    {
      title: '销售申请单号',
      index: 'ticket_discount.fhd.sale_request_id',
    },
    {
      title: '批号',
      index: 'ticket_discount.fhd.cbatch',
    },
    {
      title: '货品ID',
      index: 'ticket_discount.goods.id',
    },
    {
      title: '货品',
      index: 'ticket_discount.goods.name',
    },
    { title: '货品规格', index: 'ticket_discount.goods.type' },
    {
      title: '终端ID',
      index: 'ticket_discount.terminal.id',
    },
    {
      title: '终端',
      index: 'ticket_discount.terminal.name',
      render: 'terminal'
    },
    { title: '销售数量', index: 'ticket_discount.flow_num' },
    { title: '票折类型', index: 'ticket_discount.type_name' },
    {
      title: '余额',
      index: 'ticket_discount.balance',
    },
    // { title: '创建日期', type: 'date', index: 'ticket_discount.created_at' },
    { title: '类型', index: 'type_name' },
    { title: '单号', index: 'data_id' },
    { title: '单据审批状态', index: 'effect_name' },
    { title: '在途金额', index: 'intheway_amount' },
    { title: '金额类型', index: 'pay_name' },
    { title: '金额', index: 'amount' },
    { title: '生效日期', index: 'effect_at' },
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService,
    private route: ActivatedRoute,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }
}
