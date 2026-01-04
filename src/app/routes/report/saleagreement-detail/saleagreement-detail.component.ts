import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../table-basis';
import { transformSTColumnFilterMenu } from '../../../utils/utils-function';
import { ApproveFlowWarpComponent } from '../../../shared/components/approve-flow/approve-flow-wrap.component';

@Component({
  selector: 'app-report-saleagreement-detail',
  templateUrl: './saleagreement-detail.component.html',
})
export class ReportSaleagreementDetailComponent extends TableBasis
  implements OnInit {
  url: string = '/report/agreement_dtl/list';
  exportUrl: string = '/report/agreement_dtl/export';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '协议编号',
        ui: { placeholder: '请输入协议表编号' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          placeholder: '请选择所属公司',
          allowClear: true,
        },
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: { placeholder: '请输入客户ID' },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司名称' },
      },
      type: {
        type: 'string',
        title: '协议类型',
        enum: this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择协议类型',
        },
      },
      agno: {
        type: 'string',
        title: '协议编码',
        ui: { placeholder: '请输入协议编码' },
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
      is_date_valid: {
        type: 'string',
        title: '是否有效',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否有效',
        },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 5)
          .map(m => {
            return { label: m.name, value: m.id };
          }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        },
      },
      begin_date_from: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date', end: 'begin_date_to', format: 'YYYY-MM-DD' },
      },
      begin_date_to: {
        type: 'string',
        title: '生效日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      end_date_from: {
        type: 'string',
        title: '失效日期',
        ui: { widget: 'date', end: 'end_date_to', format: 'YYYY-MM-DD' },
      },
      end_date_to: {
        type: 'string',
        title: '失效日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      created_at_from: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', end: 'created_at_to', format: 'YYYY-MM-DD' },
      },
      created_at_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请输入货品ID' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
    },
  };
  columns: STColumn[] = [
    {
      title: '协议编号',
      index: 'agreement_id',
      width: '80px',
      fixed: 'left',
      type: 'link',
      click: item => {
        this.router.navigate(['/marketing/saleagreement', item.agreement_id], {
          queryParams: this.exportParams,
        });
      },
    },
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
    { title: '协议细单编号', index: 'agreement_dtl_id' },
    {
      title: '审批状态',
      index: 'flow_status',
      render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 5)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
      },
    },
    {
      title: '客户',
      index: 'customer_name',
      filter: {
        type: 'keyword',
        key: 'customer_name',
      },
    },
    {
      title: '配送公司',
      index: 'company_name',
      render: 'company',
      filter: {
        type: 'keyword',
        key: 'company_name',
      },
    },
    {
      title: '协议类型',
      index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '协议编码',
      index: 'agno',
      filter: {
        type: 'keyword',
        key: 'agno',
      },
    },
    {
      title: '是否有效',
      index: 'is_date_valid',
      filter: {
        key: 'is_date_valid',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '协议生效日', index: 'begin_date' },
    { title: '协议终止日', index: 'end_date' },
    { title: '审核编码', index: 'verify_code' },
    { title: '区域经理', index: 'creator_name' },
    { title: '部门', index: 'dept_name' },
    { title: '协议销售范围', index: 'cover_area' },
    { title: '货品', index: 'goods_name', render: 'goods' },
    { title: '规格', index: 'goods_type' },
    { title: '单位', index: 'goods_unit' },
    { title: '供货价', index: 'price' },
    { title: '创建日期', index: 'created_at' },
    { title: '一级分销价', index: 'l1_price' },
    { title: '二级分销价', index: 'l2_price' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {}

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    // [data] 必须包含ID属性
    rowData['id'] = rowData.agreement_id;
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 5, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }
}
