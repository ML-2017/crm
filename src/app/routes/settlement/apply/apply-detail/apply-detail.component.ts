import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { SettlementApplyDetailedEditComponent } from '../detailed-edit/detailed-edit.component';
import { SettlementApplyRelevanceFlowComponent } from '../relevance-flow/relevance-flow.component';
import { SettlementApplyDetailedListComponent } from '../detailed-list/detailed-list.component';
import { SettlementApplyFlowListComponent } from '../flow-list/flow-list.component';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementApplyDeductionDiscountListComponent } from '../deduction-discount-list/list.component';
import { SettlementApplyDeductionDiscountEditComponent } from '../deduction-discount-edit/deduction-discount-edit.component';
import {
  numColumns,
  goodsColumns,
  JSColumns,
  invoiceColumns,
  honorColumns,
  telegraphicColumns,
  discountColumns,
} from '../config/dtl-column.config';

@Component({
  selector: 'app-settlement-apply-apply-detail',
  templateUrl: './apply-detail.component.html',
})
export class SettlementApplyApplyDetailComponent extends TableBasis
  implements OnInit {
  url: string = '/settlement/dtl/list';
  record: any = {};
  isFold: boolean = true
  exportUrl: string = '/settlement/drug_flow/export';
  exportTicketDiscountUrl: string = '/settlement/ticket_discount_ledger_dtl/export';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
    },
  };

  numColumns: SVColumn[] = numColumns;
  goodsColumns: SVColumn[] = goodsColumns;
  JSColumns: SVColumn[] = JSColumns;
  invoiceColumns: SVColumn[] = invoiceColumns;
  honorColumns: SVColumn[] = honorColumns;
  telegraphicColumns: SVColumn[] = telegraphicColumns;
  discountColumns: SVColumn[] = discountColumns;

  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      type: 'checkbox',
      fixed: 'left',
      width: '32px',
    },
    { title: 'ID', sort: true, index: 'id', width: '60px' },
    {
      title: '销售单号',
      index: 'sale_request_id',
      width: '90px',
      type: 'link',
      click: item => {
        this.router.navigate(['/marketing/salereq', item.sale_request_id]);
      },
    },
    {
      title: '配送公司',
      index: 'fhd.ccusname',
      width: '160px',
      render: 'ccusname',
    },
    { title: '货品信息', index: 'goods.name', render: 'goods', width: '120px' },
    { title: 'JS类型', index: 'js_type_name', width: '80px' },
    { title: '批号', index: 'cbatch', width: '80px' },
    { title: 'JS数量/金额', render: 'fh+js', width: '160px' },
    {
      title: '操作',
      fixed: 'right',
      width: '80px',
      acl: {
        ability: ['settlement.dtl.edit'],
      },
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                SettlementApplyDetailedEditComponent,
                { record, main: this.record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '关联流向',
          iif: item => item._auth.set_drug_flow,
          type: 'modal',
          click: record => {
            this.modal
              .createStatic(
                SettlementApplyRelevanceFlowComponent,
                { i: {}, record, settlementId: record.id },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '抵扣票折',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(
                SettlementApplyDeductionDiscountEditComponent,
                { record, has_ticket_discount_ledger: false, main: this.record },
                { size: 1400 },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  resprocessCallback(data: STData[]): STData[] {
    return data.map((v: STData) => {
      v.expand = this.isFold;
      return v;
    });
  }

  add(): void {
    this.modal
      .create(
        SettlementApplyDetailedListComponent,
        { i: {}, settementId: this.record.id },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 查看所有流向
   * @param {any} data 行数据
   */
  viewAllFlow(data): void {
    this.modal
      .createStatic(
        SettlementApplyFlowListComponent,
        { record: data, dtl_st: this.st },
        { size: 1300 },
      )
      .subscribe(() => this.reload());
  }

  /** 关联流向 */
  autoBindDrugFlow(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService
      .autoBindDrugFlow(this.record.id, ids)
      .subscribe(res => {
        if (res.code === 0) {
          this.reload();
        }
      });
  }

  /** 批量关联备案 */
  relevanceRecord(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.relevanceRecord(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 批量关联协议 */
  relevanceAgreement(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.relevanceAgreement(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除细单 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.dtlRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /** 折叠展开 */
  fold(): void {
    this.isFold = !this.isFold
    this.reload()
  }
  /** 查看抵扣票折明细 */
  viewDeductionDiscount(item): void {
    this.modal
      .create(
        SettlementApplyDeductionDiscountListComponent,
        { record: item, main: this.record },
        { size: 1200 },
      )
      .subscribe(() => this.reload());
  }

  /** 关联票折抵扣 */
  addDeductionDiscount(item): void {
    this.modal
      .create(
        SettlementApplyDeductionDiscountEditComponent,
        { record: item, has_ticket_discount_ledger: true, main: this.record },
        { size: 1400 },
      )
      .subscribe(() => this.reload());
  }
}
