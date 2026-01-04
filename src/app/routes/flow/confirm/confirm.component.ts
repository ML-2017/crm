import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { ACLService } from '@delon/acl';
import { SFSchema } from '@delon/form';
import { NzTabChangeEvent } from 'ng-zorro-antd';
import { TableBasis } from '../../table-basis';
import { transformSTColumnFilterMenu } from '../../../utils/utils-function';
import { FlowService } from '../../../service/flow.service';
import { FlowConfirmSpecifyFhdComponent } from './specify-fhd/specify-fhd.component';
import { FlowBatchVerifyComponent } from './batch-verify/batch-verify.component';
import { AsyncExportComponent } from '../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-flow-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.less'],
})
export class FlowConfirmComponent extends TableBasis implements OnInit {
  url: string = '/alias/flow_record/getImportList';
  exportUrl: string = '/alias/flow_record/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  params: any = {
    type: 4,
    is_my: 4,
  };
  tabActive: number = 0;
  tabs: any[] = [{ title: '我的流向', key: 1 }];

  searchSchema: SFSchema = {
    properties: {
      delivery_company_id: {
        type: 'string',
        title: '商业公司ID',
        ui: { placeholder: '请输入商业公司ID' },
      },
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: { placeholder: '请输入商业公司' },
      },
      second_company_name: {
        type: 'string',
        title: '二级商业',
        ui: { placeholder: '请输入二级商业' },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' },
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
      goods_batch: {
        type: 'string',
        title: '货品批号',
        ui: { placeholder: '请输入货品批号' },
      },
      manager: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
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
      fhd_no: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' },
      },
      sale_request_no: {
        type: 'string',
        title: '销售申请单',
        ui: { placeholder: '请输入销售申请单' },
      },
      import_status: {
        type: 'string',
        title: '状态',
        enum: this.cacheService.getNone('import_status'),
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        },
      },
      it_can_settle: {
        type: 'string',
        title: '是否可结算',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          placeholder: '请选择是否可结算',
          widget: 'select',
          allowClear: true,
        },
      },
      flow_level: {
        type: 'string',
        title: '流向等级',
        enum: this.cacheService.getNone('ddl')['FLOW_LEVEL'],
        ui: {
          placeholder: '请选择流向等级',
          widget: 'select',
          allowClear: true,
        },
      },
      fhd_no_empty: {
        type: 'string',
        title: '发货单号为空',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          placeholder: '请选择发货单号是否为空',
          widget: 'select',
          allowClear: true,
        },
      },
      // is_verify: {
      //   type: 'string',
      //   title: '是否核实',
      //   enum: [
      //     { label: '已核实', value: 1 },
      //     { label: '未核实', value: 0 },
      //   ],
      //   ui: {
      //     placeholder: '请选择是否核实',
      //     widget: 'select',
      //     allowClear: true,
      //   },
      // },
      unique_id: {
        type: 'string',
        title: 'unique_id',
        ui: { placeholder: '请输入unique_id' },
      },
      delivery_date_from: {
        type: 'string',
        title: '销售日期',
        ui: {
          widget: 'date',
          end: 'delivery_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      delivery_date_to: {
        type: 'string',
        title: '销售日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      create_date_from: {
        type: 'string',
        title: '导入日期',
        ui: {
          widget: 'date',
          end: 'create_date_to',
          format: 'YYYY-MM-DD',
        },
      },
      create_date_to: {
        type: 'string',
        title: '导入日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'checkbox' },
    { title: '编号', index: 'id' },
    // {
    //   title: '发货单',
    //   index: 'fhd_no',
    //   renderTitle: 'fhdTitle',
    //   render: 'fhd',
    // },
    {
      title: '直连',
      index: 'is_direct_connect',
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '区域经理', index: 'manager_name' },
    { title: '部门名称', index: 'dept_name' },
    {
      title: '业务员', index: 'customer_name',
      filter: {
        type: 'keyword',
        key: 'customer_name',
      },
    },
    {
      title: '商业公司', index: 'company',
      filter: {
        type: 'keyword',
        key: 'company_name',
      },
    },
    {
      title: '二级商业公司', index: 'second_company_name',
      filter: {
        type: 'keyword',
        key: 'second_company_name',
      },
    },
    {
      title: '终端名称', index: 'terminal_name', render: 'terminal_name',
      filter: {
        type: 'keyword',
        key: 'terminal_name',
      },
    },
    {
      title: '跨范围配送',
      index: 'is_over_scope',
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
      render: 'is_over_scope',
    },
    {
      title: '省份', index: 'province_name',
      filter: {
        type: 'keyword',
        key: 'province_name',
      },
    },
    {
      title: '城市', index: 'city_name',
      filter: {
        type: 'keyword',
        key: 'city_name',
      },
    },
    { title: '区域', index: 'district_name' },
    {
      title: '货品名称', index: 'goods_name',
      filter: {
        type: 'keyword',
        key: 'goods_name',
      },
    },
    {
      title: '货品规格', index: 'goods_spec',
      filter: {
        type: 'keyword',
        key: 'goods_spec',
      },
    },
    {
      title: '货品批号', index: 'goods_batch',
      filter: {
        type: 'keyword',
        key: 'goods_batch',
      },
    },
    { title: '货品单位', index: 'goods_unit' },
    { title: '生产厂家', index: 'manufacturer' },
    { title: '生产日期', index: 'product_date' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售单价', index: 'sale_price' },
    {
      title: '销售数量',
      index: 'sale_number',
      key: 'sale_number',
      statistical: { type: 'sum', currency: false },
    },
    { title: '销售金额', index: 'sale_total_price' },
    { title: '导入日期', index: 'created_at' },
    { title: '销售申请单', index: 'sale_request_no' },
    {
      title: '状态', index: 'status',
      filter: {
        key: 'import_status',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('import_status'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '是否可结算', index: 'it_can_settle',
      filter: {
        key: 'it_can_settle',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    // {
    //   title: '是否核实',
    //   index: 'is_verify_text',
    //   filter: {
    //     key: 'is_verify',
    //     menus: [
    //       { text: '已核实', value: 1 },
    //       { text: '未核实', value: 0, checked: true },
    //     ],
    //     multiple: false,
    //   },
    // },
    {
      title: '流向等级', index: 'flow_level',
      filter: {
        key: 'flow_level',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['FLOW_LEVEL'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: 'unique_id  ', index: 'unique_id' },
    {
      title: '操作',
      width: 100,
      fixed: 'right',
      buttons: [
        {
          text: item => {
            return item.terminal_match_failed === 1
              ? '<span class="red">终端匹配失败</span>'
              : '指定发货单';
          },
          iif: item => item.is_can_confirm === 1,
          click: record => {
            if (record.terminal_match_failed === 1) return;
            this.modal
              .create(
                FlowConfirmSpecifyFhdComponent,
                { record },
                { size: 'xl' },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _aclService: ACLService,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this._aclService.canAbility('alias.flow.records')) {
      this.tabs.push({
        title: '全部流向',
        key: 2,
      });
    }
  }

  tabSelectChange(comp: NzTabChangeEvent): void {
    if (comp.index == 1) {
      this.params.type = 3;
      this.params.is_my = 0;
    } else {
      this.params.type = 4;
      this.params.is_my = 1;
    }
    this.reload();
  }

  /** 流向确认 */
  confirmFlow(): void {
    const ids = this.selectedRows.map(m => m.id);
    this._flowService.flowConfirm(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.deleteFlowRecord(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 跳转流向数据清洗
   * @param {string} path
   */
  goStep = path => {
    this.router.navigateByUrl(`/flows/${path}`);
  };

  /**
   * 是否禁用 按条件全部核实按钮
   * @returns {boolean}
   */
  get isDisabledVerifyOfQuery(): boolean {
    return Object.keys(this.exportParams).length < 1 || this.st.total < 1;
  }

  /**
   * 批量核实流向
   */
  batchVerify(): void {
    this.modal
      .create(
        FlowBatchVerifyComponent,
        {
          ids: this.selectedRows.map(m => m.id),
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 按条件全部核实
   */
  queryAllVerify(): void {
    if (this.st.total > 500) {
      this.errorService.message.info('单次核实不能超500条');
      return;
    }
    this.modal
      .create(
        FlowBatchVerifyComponent,
        {
          queryParams: this.exportParams,
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 指定发货单
   */
  specifyFlow(): void { }

  /**
   * 转入月度流向
   */
  toMonthFlow(): void {
    // 检查每条数据的状态
    const invalidFlows = this.selectedRows.filter(row =>
      row.step_1_status === 2 ||
      row.step_2_status === 2 ||
      row.step_3_status === 2
    );
    if (invalidFlows.length > 0) {
      const flowIds = invalidFlows.map(f => f.id).join('/');
      this.errorService.message.error(`流向ID${flowIds}的数据未清洗成功，无法导入月流向模块`);
      return;
    }
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.transferToMonthFlow(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
