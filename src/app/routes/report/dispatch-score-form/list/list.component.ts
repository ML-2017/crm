import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-dispatch-score-list',
  templateUrl: './list.component.html',
})
export class ReportDispatchScoreFormComponent extends TableBasis
  implements OnInit {
  url: string = '/uf/sync/fhd/score_adjust_report_list';
  exportUrl: string = '/uf/sync/fhd/score_adjust_report_export';
  searchSchema: SFSchema = {
    properties: {
      cdlno: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' },
      },
      sale_request_id: {
        type: 'number',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      ccusname: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '销售部门',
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
      cinvstd: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },

      cinvname: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      score_user: {
        type: 'string',
        title: '调整人',
        ui: { placeholder: '请输入调整人' },
      },
      score_from: {
        type: 'string',
        title: '调整日期',
        ui: { widget: 'date', end: 'score_to', format: 'YYYY-MM-DD' },
      },
      score_to: {
        type: 'string',
        title: '调整日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
    },
  };
  columns: STColumn[] = [
    {
      title: '所属公司',
      index: 'sys_company.name',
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
    { title: '发货单号', index: 'cdlcode' },
    { title: '销售申请单号', index: 'sale_request_id' },
    {
      title: '发货日期',
      sort: { default: 'descend' },
      index: 'ddate',
      renderTitle: 'ddate',
    },
    { title: '业务员', index: 'cpersonname' },
    { title: '销售部门', index: 'cdepname' },
    { title: '配送公司', index: 'ccusname' },
    { title: '货品名称', index: 'cinvname' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '单位', index: 'cinvm_unit' },
    { title: '数量', index: 'iquantity' },
    {
      title: '已结/应结(分值)',
      index: 'settled_score_all',
      render: 'settled_score_all',
    },
    { title: '期初已结分值', index: 'qc_settled_score' },
    {
      title: '调整分值/调整人/调整描述/调整时间',
      index: 'payees',
      render: 'payees',
    },
  ];

  constructor(private _injector: Injector, private _flowService: FlowService) {
    super(_injector);
  }

  ngOnInit(): void {}

  export(): void {}
}
