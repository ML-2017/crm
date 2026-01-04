import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyAccountRelatedReturnComponent } from '../related-return/related-return.component';
import { SettlementAccountBatchEditPointComponent } from '../batch-edit-point/batch-edit-point.component';
import { SettlementApplyService } from '../../../../service/settlement.service';

@Component({
  selector: 'app-settlement-account-statement-account',
  templateUrl: './statement-account.component.html',
  styles: [`
    .box-padding {
       padding:0 15px;
    }
  `]
})
export class SettlementAccountStatementAccountComponent extends TableBasis implements OnInit {
  url: string = '/settlement/dtl/list_by_code?type=dtls';
  exportUrl: string = '/settlement/list/export';
  record: any
  searchSchema: SFSchema = { properties: {} };
  js_type_options = this.cacheService.getNone('ddl')['SETTLEMENTDTL.JS_TYPE'];
  js_type_loading: boolean = false;
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '发货单号', index: 'fhd_id' },
    { title: '发货日期', index: 'ddate' },
    { title: '配送公司', render: 'delivery_company' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods_name' },
    { title: '发货方式', index: 'fh_type_name' },
    { title: '发货扣点', render: 'fh_kd', key: 'fh_kd', index: 'fh_kd' },
    { title: '结算标准', index: 'js_price_type_name' },
    { title: '结算类型', index: 'js_type', render: 'js_type' },
    { title: '批号', index: 'cbatch' },
    { title: '发货数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '关闭数量', index: 'close_quantity', key: 'close_quantity', statistical: { type: 'sum', currency: false } },
    { title: '已结数量', index: 'settled_quantity', key: 'settled_quantity', statistical: { type: 'sum', currency: false } },
    { title: '预占数量', index: 'settling_quantity', key: 'settling_quantity', statistical: { type: 'sum', currency: false } },
    { title: '退货未结数量', index: 'unsettlement_quantity', key: 'unsettlement_quantity', statistical: { type: 'sum', currency: false } },
    { title: '本次流向数量', index: 'js_qty', key: 'js_qty', statistical: { type: 'sum', currency: false } },
    { title: '本次退货JS数量', index: 'back_js_qty', key: 'back_js_qty', statistical: { type: 'sum', currency: false } },
    { title: '备案号', render: 'sale_record' },
    { title: '协议号', render: 'agreement' },
    { title: '本单共JS数量', index: 'js_qty_total', key: 'js_qty_total', statistical: { type: 'sum', currency: false } },
    { title: '本次JS金额', index: 'js_amount', key: 'js_amount', statistical: { type: 'sum', currency: false } },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          text: '关联退货JS',
          click: (record) => {
            this.modal.create(SettlementApplyAccountRelatedReturnComponent,
              { i: { id: record.fhd_id, code: this.listQueryParams.code }, record }, { size: 1200 }).subscribe(() => this.reload());
          }
        }
      ]
    }
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private _settlementApplyService: SettlementApplyService
  ) {
    super(_injector);
  }


  ngOnInit(): void { }
  resprocessCallback(data: STData[]): STData[] {
    return data.map((v: STData) => {
      v.back_js_qty = Math.abs(v.back_js_qty);
      return v;
    });
  }

  /**
   * 获取预计结算数量合计
   */
  get js_qty_total(): number {
    return this.st._data.reduce((total, item) => total + (Number(item.js_qty) || 0), 0);
  }

  /**
   * 获取预计结算金额合计
   */
  get js_amount_total(): number {
    const sum = this.st._data.reduce((total, item) => total + (item.js_amount || 0), 0);
    return Math.round(sum * 100) / 100;

  }


  /**
   * 编辑细单单个字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editChange(value, item, instance): void {
    let params: any = {
      ids: [item.id],
      update: { fh_kd: value },
      code: this.listQueryParams.code,
      type: 'dtls'
    };
    this._settlementApplyService.updateSettlementDtlByCode(params).subscribe((res) => {
      instance.loading = false;
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 结算类型
   * @param {number} value
   * @param {any} item
   */
  jsTypeChange(value, item): void {
    let params: any = {
      ids: [item.id],
      update: { js_type: value },
      code: this.listQueryParams.code,
      type: 'dtls'
    };
    this.js_type_loading = true;
    this._settlementApplyService.updateSettlementDtlByCode(params).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
      this.js_type_loading = false;
    });
  }

  /**
   * 批量修改发货扣点
   */
  batchEditPoint(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SettlementAccountBatchEditPointComponent, { i: { ids: ids, code: this.listQueryParams.code } }, { size: 'md' })
      .subscribe(() => {
        this.selectedRows = [];
        this.st.reload();
      });
  }
}
