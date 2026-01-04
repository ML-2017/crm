import { Component, OnInit, Injector } from '@angular/core';
import { DiscountService } from '../../../../service/discount.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-discount-sale-book-detail-list',
  templateUrl: './list.component.html',
})
export class DiscountSaleBookDetailTableListComponent extends TableBasis implements OnInit {
  url: string = '/discount/sale-dtl/list?hide=0';
  exportUrl: string = '/discount/sale-dtl/report_export';

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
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
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员',
        },
      },
      discount_type: {
        type: 'string',
        title: '折扣类型',
        enum: this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择折扣类型' }
      },
      main_id: {
        type: 'string',
        title: '来源单号',
        ui: {
          placeholder: '请输入来源单号',
        },
      }
    },
  };

  columns: STColumn[] = [
    {
      title: '所属公司',
      index: 'sale_discount.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '部门ID',
      index: 'dept_id',
    },
    {
      title: '部门名称',
      index: 'dept.name',
    },
    {
      title: '业务员ID',
      index: 'sale_discount.operator_id',
    },
    {
      title: '业务员',
      index: 'sale_discount.operator.name',
    },
    {
      title: '折扣类型', index: 'sale_discount.type_name',
      filter: {
        key: 'discount_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE'], 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '余额',
      index: 'sale_discount.balance',
    },
    {
      title: '来源类型', index: 'source_type_name',
      filter: {
        key: 'source_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_DISCOUNT_DTL.SOURCE_TYPE'], 'label', 'value'),
        multiple: false,
      },
    },
    { title: '来源单号', index: 'main_id' },
    {
      title: '单据状态', index: 'main._flow.status_name',
      filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUA'], 'label', 'value'),
        multiple: false,
      },
    },
    { title: '金额', index: 'money' },
    { title: '创建日期', index: 'created_at', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: 'JSL', index: 'main.JSL' },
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
