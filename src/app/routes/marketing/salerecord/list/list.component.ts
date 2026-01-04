import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingSalerecordEditComponent } from '../edit/edit.component';
import { MarketingSalerecordTransferComponent } from '../business-transfer/business-transfer.component';
import { FlowService } from '../../../../service/flow.service';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { MarketingSalerecordDisabledPayeeComponent } from '../disabled-payee/disabled-payee.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { ACLService } from '@delon/acl';

@Component({
  selector: 'app-marketing-salerecord-list',
  templateUrl: './list.component.html',
})
export class MarketingSalerecordListComponent extends TableBasis
  implements OnInit {
  url: string = `/sale_record/list`;
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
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
          defaultExpandAll: false,
          defaultExpandedKeys: [1, 27, 38, 56, 99, 172, 304],
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' },
      },
      terminal_name: {
        type: 'string',
        title: '终端',
        ui: { placeholder: '请输入终端' },
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: { placeholder: '请输入货品' },
      },
      goods_spec: {
        type: 'string',
        title: '规格',
        ui: { placeholder: '请输入规格' },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请输入货品ID' },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 1)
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
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' },
      },
      payee_name: {
        type: 'string',
        title: '收款人',
        ui: { placeholder: '请输入收款人' },
      },
      mobile: {
        type: 'string',
        title: '收款人电话',
        ui: { placeholder: '请输入收款人电话' },
      },
      customer_type: {
        type: 'string',
        title: '客户类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择客户类型',
        },
      },
      customer_pattern: {
        type: 'string',
        title: '客户模式',
        enum: this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_PATTERN'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择客户模式',
        },
      },
      'region[]': {
        type: 'string',
        title: '开户所在地',
        enum: this.cacheService.getNone('district'),
        ui: {
          widget: 'cascader',
          placeholder: '请选择开户所在地',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      payee_type: {
        type: 'string',
        title: '收款人类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择收款人类型',
        },
      },
      ticket_price: {
        type: 'string',
        title: '出票价',
        ui: { placeholder: '请输入出票价' },
      },
      is_company: {
        type: 'string',
        title: '是否公司',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否公司',
        },
      },
      update_date_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'update_from_to',
          format: 'YYYY-MM-DD',
        }
      },
      update_from_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      width: '60px',
      fixed: 'left',
    },
    {
      title: '审批状态',
      index: 'flow_status',
      render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 1)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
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
    { title: '版本/原单', index: 'version', render: 'version' },
    { title: '部门', render: 'dept', index: 'dept.name' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '区域经理', index: 'creator.name' },
    { title: '业务员', index: 'customer_name', render: 'customer' },
    { title: '省份', index: 'province.name' },
    { title: '地区', index: 'city.name' },
    {
      title: '老客户',
      type: 'yn',
      index: 'is_old',
      yn: { truth: 1 },
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '是否需流向',
      type: 'yn',
      index: 'need_flow',
      yn: { truth: 1 },
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '客户类型',
      index: 'customer_type_name',
      filter: {
        key: 'customer_type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_TYPE'],
          'label',
          'value',
        ),
        multiple: true,
      },
    },
    {
      title: '客户模式',
      index: 'customer_pattern_name',
      filter: {
        key: 'customer_pattern',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SALERECORD.CUSTOMER_PATTERN'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '销售级别',
      index: 'sale_level_name',
      filter: {
        key: 'sale_level',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SALERECORD.SALE_LEVEL'],
          'label',
          'value',
        ),
        multiple: true,
      },
    },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '备案日期',
      sort: true,
      index: 'record_date',
      renderTitle: 'record_date',
    },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', sort: true, index: 'created_at' },
    { title: '更新人', index: 'updater.name', render: 'updater' },
    { title: '更新日期', sort: true, index: 'updated_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-nowrap',
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MarketingSalerecordEditComponent,
                {
                  record,
                  readOnlys: !record._flow
                    ? [
                      'sys_company_id',
                      'customer_id',
                      'specific_customer',
                      'customer_name',
                    ]
                    : [],
                },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth.change,
          text: '变更',
          type: 'link',
          click: reload => {
            this._saleRecordService.change(reload.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
                this.router.navigate(['/marketing/salerecord', res.data.id]);
              }
            });
          },
        },
        {
          iif: item => item._auth.activate && item.status == 0,
          text: '激活',
          type: 'link',
          click: reload => {
            this._saleRecordService.activate(reload.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
        {
          iif: item => item._auth.abandon && item.status == 1,
          text: '废除',
          type: 'link',
          pop: {
            title: '确认要废除备案吗？废除后可能无法激活！',
          },
          click: record => {
            if (!record.source) {
              this._modalServ.confirm({
                nzTitle: '温馨提示',
                nzContent: `#${record.id} 此条记录为最新记录，作废后会导致此客户无法变更备案表，是否真的要作废`,
                nzOnOk: () => {
                  this.abandon(record.id);
                },
              });
            } else {
              this.abandon(record.id);
            }
          },
        },
        {
          acl: {
            ability: ['business.transfer'],
          },
          iif: item => item._flow.status === 2,
          text: '业务转移',
          click: record => {
            this.modal
              .create(
                MarketingSalerecordTransferComponent,
                {
                  record,
                  readOnlys: !record._flow
                    ? [
                      'sys_company_id',
                      'customer_id',
                      'specific_customer',
                      'customer_name',
                    ]
                    : [],
                },
                { size: 1200 },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _modalServ: NzModalService,
    private _flowService: FlowService,
    private _aclService: ACLService,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    this.dataSend.listen.subscribe(param => {
      if (param.event === 'salerecordRes') {
        this.st.reload();
      }
    });

    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  /**
   * 废除
   * @param {number} id 备案表ID
   */
  abandon(id: number): void {
    this._saleRecordService.abandon(id).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        MarketingSalerecordEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(id => {
        if (id) {
          this.st.reload();
          this.router.navigate(['/marketing/salerecord', id]);
        }
      });
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 1, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }

  /** 合并备案表 */
  merge(): void {
    const ids: number[] = this.getRowCheckIds();
    this._saleRecordService.merge(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
        this.router.navigate(['/marketing/salerecord', res.data.id]);
      }
    });
  }

  /** 收款人导入 */
  importPayee(): void {
    this.modal
      .createStatic(
        ImportFileComponent,
        {
          title: '备案收款人',
          tempUrl: '/sale_record/download_tpl',
          fileName: 'payee',
          url: `/sale_record/import_payees`,
        },
        { size: 'sm' },
      )
      .subscribe(() => this.reload());
  }

  /** 禁用收款人 */
  disabledPayee(): void {
    this.modal
      .createStatic(
        MarketingSalerecordDisabledPayeeComponent,
        { i: {} },
        { size: 'md' },
      )
      .subscribe();
  }

  /**
   * 查看
   * @param {any} item
   */
  view(item: any): void {
    this.router.navigate(['/marketing/salerecord', item.id], {
      queryParams: this.exportParams,
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._saleRecordService.remove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
