import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { TransfersService } from '../../../../service/transfers.service';
import { TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent } from '../detail-edit/detail-edit.component';

@Component({
  selector: 'app-transfers-money-margin-turn-goods-money-detail-list',
  templateUrl: './detail-list.component.html',
})
export class TransfersMoneyMarginTurnGoodsMoneyDetailListComponent extends TableBasis implements OnInit {
  url: string = '/transfer/bzh/dtl/list';
  record: any = {};

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
      }
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '来源单号', render: 'source',
      filter: {
        key: 'source_type',
        menus: [
          {text: '电汇', value: 'dh'},
          {text: '承兑', value: 'cd'},
          {text: '期初', value: 'qc'},
          {text: '转款', value: 'zk'},
        ],
        multiple: false,
      }
    },
    { title: '款项类型', render: 'kx_type' },
    { title: '单位名称', render: 'company' },
    { title: '业务员', render: 'operator' },
    { title: '区域经理', render: 'manager' },
    { title: '部门', render: 'dept' },
    { title: '金额', index: 'amount', render: 'amount', key: 'amount', statistical: {type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector,
    private _transfersService: TransfersService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.scroll = {};
  }

  add(): void {
    this.modal
      .createStatic(TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent, { i: {id: 0}, main: this.record }, {size: 1340})
      .subscribe(() => this.reload());
  }

  /**
   * 编辑金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editDtlChange(value, item, instance): void {
    this._transfersService.bzhDtlEdit(item.id, value).subscribe((res) => {
      if(res.code === 0) {
        instance.loading = false;
      } else {
        instance.recoverValue();
      }
      this.reload();
    });
  }

  get totalColumns(): STColumn[] {
    return this.deepGet(this.record, 'dk_type') == 1 ? this.columns.filter(v => v.index != 'cd_id') : this.columns.filter(v => v.index != 'dh_id');
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._transfersService.bzhDtlRemove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
