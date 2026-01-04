import { Component, OnInit, Injector } from '@angular/core';
import { debounceTime } from 'rxjs/operators';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { sumBy } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SettlementJcApplyListEditComponent } from '../edit/edit.component';
import { FlowService } from '../../../../service/flow.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { NzModalService } from 'ng-zorro-antd';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-settlement-settlement-jc-apply-list',
  templateUrl: './list.component.html',
  styleUrls: ['../apply-list.less'],
})
export class SettlementJcApplyListComponent extends TableBasis
  implements OnInit {
  url: string = '/centralized_procurement/settlement/list';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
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
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: { placeholder: '请输入推广人ID' },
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
      js_type: {
        type: 'string',
        title: 'JS类型',
        enum: this.cacheService.getNone('ddl')[
          'CENTRALIZED_PROCUREMENT.JS_TYPE'
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择JS类型',
          allowClear: true,
        },
      },
      fy_type: {
        type: 'string',
        title: '费用形式',
        enum: this.cacheService.getNone('ddl')[
          'CENTRALIZED_PROCUREMENT.FY_TYPE'
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择费用形式',
          allowClear: true,
        },
      },
      fh_type: {
        type: 'string',
        title: '发货方式',
        enum: this.cacheService.getNone('ddl')[
          'CENTRALIZED_PROCUREMENT.FH_TYPE'
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择发货方式',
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
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' },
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
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 23)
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
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
      click: record => {
        this.router.navigate(['/settlement-jc/apply', record.id], {
          queryParams: this.exportParams,
        });
      },
    },
    {
      title: '流程',
      index: 'flow_status',
      render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id === 23)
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
    {
      title: '结算申请日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'apply_date',
    },
    { title: 'JS类型', index: 'js_type_text' },
    { title: '省份', index: 'province.name' },
    { title: '推广人', render: 'promoter' },
    { title: '保证金', index: 'is_bond_text' },
    { title: '区域经理', render: 'creator' },
    { title: '部门', render: 'dept' },
    { title: '费用形式', render: 'fy_type' },
    { title: '发货方式', render: 'fh_type' },
    {
      title: '本单金额',
      sort: true,
      index: 'money',
      key: 'jsTotal',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '历史尾款',
      sort: true,
      index: 'can_pay_history_retainage',
      key: 'historyTotal',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '付款金额',
      sort: true,
      index: 'payment',
      key: 'total',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '本单尾款',
      sort: true,
      index: 'retainage',
      key: 'restTotal',
      statistical: { type: 'sum', currency: false },
    },
    { title: '申请时间', index: 'created_at' },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      acl: {
        ability: ['settlement.edit'],
      },
      buttons: [
        {
          acl: {
            ability: ['centralized_procurement_settlement.edit'],
          },
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                SettlementJcApplyListEditComponent,
                { record, have_dtls: record._auth.have_dtls },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '复制',
          pop: {
            title: '确认复制结算单吗?',
          },
          iif: item => item._auth.copy,
          click: item => {
            this._settlementJcService.copySettlement(item.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
                this.actionModalMsg(
                  res.data.id,
                  '已复制成功',
                  res.data.messages,
                );
              }
            });
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,
    private _modalService: NzModalService,
    private _aclService: ACLService,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    this.dataSend.listen.pipe(debounceTime(2000)).subscribe(param => {
      if (param.event === 'settlementResJc') {
        this.st.reload();
      }
    });

    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  /** 求和已选择的本单金额 */
  get jsTotalSum(): number {
    return sumBy(this.selectedRows, item =>
      !!item.money ? parseFloat(item.money) : 0,
    );
  }

  /** 求和已选择的共付金额 */
  get payTotalSum(): number {
    return sumBy(this.selectedRows, item =>
      !!item.payment ? parseFloat(item.payment) : 0,
    );
  }

  /** 求和已选择的尾款金额 */
  get restTotalSum(): number {
    return sumBy(this.selectedRows, item =>
      !!item.retainage ? parseFloat(item.retainage) : 0,
    );
  }

  /** 求和已选择的历史尾款 */
  get historyTotalSum(): number {
    return sumBy(this.selectedRows, item =>
      !!item.can_pay_history_retainage
        ? parseFloat(item.can_pay_history_retainage)
        : 0,
    );
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(
        SettlementJcApplyListEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 23, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementJcService.settlementRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 操作成功后模态框信息交互
   * @param {number} id 销售单ID
   * @param {string} title 模态框标题
   * @param {any} msgList 模态框内容
   */
  actionModalMsg(id: number, title, msgList): void {
    if (!id) return;
    let showMsg = '';
    showMsg = `<b>是否打开-#${id}?</b>`;
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: showMsg,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/settlement-jc/apply', id]);
      },
      nzOkText: '打开',
      nzCancelText: '返回列表',
    });
  }
}
