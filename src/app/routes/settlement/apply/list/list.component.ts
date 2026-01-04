import { Component, OnInit, Injector } from '@angular/core';
import { debounceTime } from 'rxjs/operators';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { sumBy } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyListEditComponent } from '../edit/edit.component';
import { FlowService } from '../../../../service/flow.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { NzModalService } from 'ng-zorro-antd';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-settlement-settlement-apply-list',
  templateUrl: './list.component.html',
  styleUrls: ['../apply-list.less'],
})
export class SettlementApplyListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/list';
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
        ui: { placeholder: '请输入ID' }
      },
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' }
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' }
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      s2: {
        type: 'string',
        title: '片区经理',
        ui: { placeholder: '请输入片区经理' }
      },
      s3: {
        type: 'string',
        title: 'JS会计',
        ui: { placeholder: '请输入JS会计' }
      },
      s4: {
        type: 'string',
        title: 'JS组长',
        ui: { placeholder: '请输入JS组长' }
      },
      s5: {
        type: 'string',
        title: 'JS财务副经理',
        ui: { placeholder: '请输入JS财务副经理' }
      },
      payee_name: {
        type: 'string',
        title: '收款人',
        ui: { placeholder: '请输入收款人' }
      },
      fy_types: {
        type: 'string',
        title: '费用形式',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择费用形式',
          allowClear: true,
        }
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
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 2).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          widget: 'select',
          placeholder: '请选择流程步骤',
          allowClear: true,
          mode: 'multiple',
        }
      },
      create_date_from: {
        type: 'string',
        title: '创建日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      s3_date_from: {
        type: 'string',
        title: '结算会计审批',
        ui: { widget: 'date', end: 's3_date_to', format: 'YYYY-MM-DD' }
      },
      s3_date_to: {
        type: 'string',
        title: '结算会计审批',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      is_jz: {
        type: 'string',
        title: '流向借支',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: { widget: 'radio' }
      },
      memo: {
        type: 'string',
        title: '备注',
        ui: {
          widget: 'textarea',
          autosize: { minRows: 2, maxRows: 6 },
          grid: { span: 24 }
        }
      }
    }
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
      click: (record) => {
        this.router.navigate(['/settlement/apply', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: true,
      }
    },
    {
      title: '流程', index: 'flow_status', render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 2).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    { title: '业务员', index: 'customer.name', render: 'customer' },
    { title: '推广人', index: 'promoter.name' },
    { title: '配送公司', index: 'company.name' },
    { title: '区域经理', index: 'creator.name', render: 'creator', filter: { key: 'creator_name', type: 'keyword' } },
    { title: '部门', index: 'creator.dept_name', renderTitle: 'dept' },
    {
      title: '费用形式', index: 'fy_type_name', render: 'fyType',
      filter: {
        key: 'fy_types',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'], 'label', 'value'),
        multiple: true,
      },
    },
    {
      title: '历史尾款',
      sort: true,
      index: 'rest_history_total',
      format: (item) => `${item.rest_history_total ? item.rest_history_total : 0}`,
      key: 'historyTotal',
      statistical: { type: 'sum', currency: false }
    },
    { title: '本单金额', sort: true, index: 'js_total', key: 'jsTotal', statistical: { type: 'sum', currency: false } },
    { title: '共付金额', sort: true, index: 'pay_total', key: 'total', statistical: { type: 'sum', currency: false } },
    { title: '尾款金额', sort: true, index: 'rest_total', key: 'restTotal', statistical: { type: 'sum', currency: false } },
    { title: '尾款是否贴票', index: 'rest_ticket', type: 'yn' },
    { title: '杂费', index: 'fee_zdzf' },
    {
      title: '流向借支', index: 'is_jz', render: 'isJz',
      filter: {
        key: 'is_jz',
        menus: [{ text: '是', value: 1 }, { text: '否', value: 0 }],
        multiple: false,
      },
    },
    { title: '录入日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at', renderTitle: 'createdAt' },
    { title: '区域经理', index: 's1.name', render: 's1', filter: { key: 's1', type: 'keyword' } },
    { title: '区域经理审核时间', sort: true, type: 'date', index: 's1_at', format: (item) => this.formatHtml(item.s1_at) },
    { title: '片区经理审核', index: 's2', render: 's2', filter: { key: 's2', type: 'keyword' } },
    { title: '片区经理审核时间', sort: true, type: 'date', index: 's2_at', format: (item) => this.formatHtml(item.s2_at) },
    { title: 'JS会计审核', index: 's3', render: 's3', filter: { key: 's3', type: 'keyword' } },
    { title: 'JS会计审核时间', sort: true, type: 'date', index: 's3_at', format: (item) => this.formatHtml(item.s3_at) },
    { title: 'JS组长审核', index: 's4', render: 's4', filter: { key: 's4', type: 'keyword' } },
    { title: 'JS组长审核时间', sort: true, type: 'date', index: 's4_at', format: (item) => this.formatHtml(item.s4_at) },
    { title: '财务副经理审核', index: 's5', render: 's5', filter: { key: 's5', type: 'keyword' } },
    { title: '财务副经理审核时间', sort: true, type: 'date', index: 's5_at', format: (item) => this.formatHtml(item.s5_at) },
    {
      title: '流程完成', index: '_flow.status', type: 'badge',
      badge: {
        0: { text: '未送审', color: 'default' },
        1: { text: '审批中', color: 'processing' },
        2: { text: '已审批', color: 'success' },
      }
    },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      acl: {
        ability: ['settlement.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SettlementApplyListEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '复制',
          pop: {
            title: '确认复制结算单吗?',
          },
          click: (item) => {
            this._settlementApplyService.copySettlement(item.id).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
                this.actionModalMsg(res.data.id, '已复制成功', res.data.messages);
              }
            });
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
    private _modalService: NzModalService,
    private _aclService: ACLService,
    private _flowService: FlowService) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    this.dataSend.listen.pipe(debounceTime(2000)).subscribe((param) => {
      if (param.event === 'settlementRes') {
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
    return sumBy(this.selectedRows, (item) => !!item.js_total ? parseFloat(item.js_total) : 0);
  }

  /** 求和已选择的共付金额 */
  get payTotalSum(): number {
    return sumBy(this.selectedRows, (item) => !!item.pay_total ? parseFloat(item.pay_total) : 0);
  }

  /** 求和已选择的尾款金额 */
  get restTotalSum(): number {
    return sumBy(this.selectedRows, (item) => !!item.rest_total ? parseFloat(item.rest_total) : 0);
  }

  /** 求和已选择的历史尾款 */
  get historyTotalSum(): number {
    return sumBy(this.selectedRows, (item) => !!item.rest_history_total ? parseFloat(item.rest_history_total) : 0);
  }

  /**
   * 字段转换html片段代码
   * @param {string} field
   */
  formatHtml(field: string): string {
    return field ? `<span>${field}</span>` : `<span class="gray-400">无记录</span>`;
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
      .createStatic(SettlementApplyListEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 2, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.remove(ids).subscribe((res) => {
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
    let showMsg = ''
    showMsg = `<b>是否打开-#${id}?</b>`
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: showMsg,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/settlement/apply', id]);
      },
      nzOkText: '打开',
      nzCancelText: '返回列表',
    });
  }
}
