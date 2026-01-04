import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STComponent } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { SingleEditComponent } from '../../../../shared/components/single-edit/single-edit.component';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-settlement-apply-flow-list',
  templateUrl: './flow-list.component.html',
})
export class SettlementApplyFlowListComponent extends TableBasis
  implements OnInit {
  url: string = null;
  record: any = {};
  /** 结算细单列表实例 */
  dtl_st: STComponent;

  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号',
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '终端销售日期', index: 'drug_flow_formal_time' },
    { title: '正式流向', index: 'flow_type_name', render: 'flow' },
    {
      title: '直连',
      index: 'is_direct_connect',
      filter: {
        key: 'is_direct_connect',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '配送公司', index: 'delivery_company_name' },
    { title: '终端名称', index: 'terminal_name' },
    { title: '货品(ID/名称/批号)', index: 'goods_name', render: 'goods' },
    { title: '销售申请单', index: 'sale_request_id' },
    { title: '发货单号', index: 'uf_dl_code' },
    { title: '流向总数', index: 'drug_flow_quantity' },
    { title: '剩余', index: 'sy_quantity' },
    { title: '预占', index: 'yz_quantity' },
    { title: '本次', index: 'quantity', render: 'quantity' },
    {
      title: '操作',
      fixed: 'right',
      width: '60px',
      acl: {
        ability: ['	settlement.dtl.edit'],
      },
      buttons: [
        {
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定删除吗？',
          },
          iif: item => item._auth.delete,
          click: record => {
            this._settlementApplyService
              .drugFlowRemove([record.id])
              .subscribe(res => {
                if (res.code === 0) {
                  this.reload();
                  this.dtl_st.reload();
                }
              });
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
    private nzModal: NzModalRef,
  ) {
    super(_injector);
  }

  @ViewChild('st', { static: false }) st: STComponent;

  ngOnInit(): void {
    this.url = `/settlement/drug_flow/list?settlement_dtl_id=${this.record.id}`;
  }

  /**
   * 编辑本次数量
   * @param {string|number} 当前编辑的数据
   * @param {any} item 表格行数据
   * @param {SingleEditComponent} instance 组件实例
   */
  editQuantity(value: number, item: any, instance: SingleEditComponent): void {
    this._settlementApplyService
      .drugFlowEdit(item.id, { quantity: value })
      .subscribe(res => {
        if (res.code === 0) {
          this.reload();
        } else {
          instance.recoverValue();
        }
      });
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.drugFlowRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
        this.dtl_st.reload();
      }
    });
  }

  close() {
    this.nzModal.destroy(true);
  }
}
