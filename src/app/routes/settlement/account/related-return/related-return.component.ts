import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';

@Component({
  selector: 'app-settlement-account-related-return',
  templateUrl: './related-return.component.html',
  styles: [`
    .tag-group {
      padding: 0 10px 10px;
      max-height: 186px;
      overflow-y: auto;
      .title {
        display: flex;
        justify-content: space-between;
        padding-bottom: 6px;
        margin-bottom: 6px;
        border-bottom: solid 1px @gray-200;
        .btn {
          color: @red;
          cursor: pointer;
        }
      }
      ::ng-deep {
        .ant-tag {
          margin: 4px;
        }
      }
    }
`]

})
export class SettlementApplyAccountRelatedReturnComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '/settlement/list/export';
  record: any
  i: any;
  searchSchema: SFSchema = { properties: {} };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    { title: '数量', index: 'iquantity' },
    { title: '批号', index: 'cbatch' },
    { title: '合计金额', index: 'isum' },
    { title: '核销金额', index: 'hx_money' },
    { title: '已结(预结)', index: 'js_total_1' },
    { title: '本次JS数量', render: 'js_qty' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private _settlementApplyService: SettlementApplyService,
    private message: NzMessageService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/uf/sync/fhd/get_back_order/${this.i.id}`
  }

  afterClose(item: any): void {
    this.selectedRows = this.selectedRows.filter(w => w.id !== item.id);
  }

  /**
   * 清除全部
   */
  closeAll(): void {
    this.selectedRows = [];
  }
  /**
   * 编辑金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editChange(value, item, instance): void {
    if (value < 0 && Math.abs(value) <= Math.abs(item.iquantity)) {
      item.js_qty = value;
    } else {
      instance.recoverValue();
      this.message.error('本次JS数量必须为负数且不能大于发货单数量');
    }
    instance.loading = false;
  }
  /**
   * 保存
   */
  save(): void {
    const back_fhd_ids = {};
    let back_js_qty = 0;

    this.selectedRows.forEach(item => {
      back_fhd_ids[item.id] = item.js_qty;
      back_js_qty += item.js_qty;
    });
    let params = {
      ids: [this.i.id],
      code: this.i.code,
      type: 'dtls',
      update: { back_fhd_ids: back_fhd_ids, back_js_qty: back_js_qty }
    }
    this._settlementApplyService.updateSettlementDtlByCode(params).subscribe(res => {
      if (res.code === 0) {
        this.nzmodal.close(true);
      }
    });
  }
}
