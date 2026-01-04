import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { format } from 'date-fns';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-achie-performance-money-list',
  templateUrl: './list.component.html',
})
export class AchiePerformanceMoneyListComponent extends TableBasis implements OnInit {
  url: string = '/cabin/index_release/achievementList?stype=1';
  date = format(new Date(), 'YYYY-MM')
  isSkip = false
  exportUrl: string = '/cabin/index_release/achievementListExport?stype=1';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY',
        }
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      cdlno: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' },
      },
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: { placeholder: '请输入商业公司' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_spec: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      manage_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' },
      },
      is_count_performance: {
        type: 'string',
        title: '计入部门业绩',
        enum: this.cacheService.getNone('ddl')['DEPT_GOODS.SET_PROVINCE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否计入部门业绩'
        },
      },
      ddate: {
        type: 'string',
        title: '发货单日期',
        ui: { widget: 'date' },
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
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      type: {
        type: 'string',
        title: '计算依据',
        enum: this.cacheService.getNone('ddl')['PERFORMANCE_FHD_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择计算依据',
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name', width: '80px', fixed: 'left' },
    { title: '计算依据', index: 'type_text' },
    {
      title: '发货单号',
      index: 'cdlno',
    },
    {
      title: '销售申请号',
      index: 'sale_request_id',
    },
    { title: '日期', index: 'ddate' },
    { title: '单位名称', index: 'delivery_company', render: 'delivery_company' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '销售部门', index: 'dept', render: 'dept' },
    { title: '是否计入部门业绩', index: 'is_count_performance', render: 'is_count_performance' },
    { title: '货品编号', index: 'goods', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    { title: '单位', index: 'cinvm_unit' },
    { title: '数量', index: 'iquantity' },
    { title: '件数', index: 'amount' },
    { title: '每件数量', index: 'rel' },
    { title: '赠送数量', index: 'zssl' },
    { title: 'JS价', index: 'deal_price' },
    { title: '部门金额', index: 'money' },
    { title: '中心业绩金额', index: 'centre_money' },
  ];

  constructor(
    private _injector: Injector,
    private _flowService: FlowService) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.dept_id || params.user_id) {
        this.isSkip = true
        this.listQueryParams = params;
        if (params.date) {
          this.date = params.date
        } else {
          this.date = ''
          this.params.date = ''
        }
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });

  }

  ngOnInit(): void {
    this.searchFrom({ date: this.date })
  }

  onChangeMonth(value): void {
    this.params.date = format(value, 'YYYY-MM')
    this.reload()
  }

  resetList(): void {
    this.isSkip = false
    this.listQueryParams = {};
    this.params = {};
    this.params.date = format(new Date(), 'YYYY-MM')
    this.date = format(new Date(), 'YYYY-MM')
    this.reload()
  }

  /**
* 高级查询回调
* @param {any} value 查询参数
*/
  searchCallback(value: any): void {
    if (value.year || value.ddate) {
      this.params.date = ''
      this.date = ''
    } else if ((!value.year || !value.ddate) && !this.date) {
      this.params.date = format(new Date(), 'YYYY-MM')
      this.date = format(new Date(), 'YYYY-MM')
    }
  }
}
