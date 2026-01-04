import { Component, OnInit, Injector } from '@angular/core';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementBgzCostTypeEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-settlement-bgz-cost-type-list',
  templateUrl: './list.component.html',
})
export class SettlementBgzCostTypeListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/fee_type/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '编号'
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '名称', index: 'name' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        { 
          text: '编辑',
          iif: (item) => this.deepGet(item, '_auth.edit'), 
          click: (record) => {
            this.modal.create(SettlementBgzCostTypeEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyBgzService: SettlementApplyBgzService) {
      super(_injector);
    }

  ngOnInit(): void { }

  add(): void {
    this.modal
      .createStatic(SettlementBgzCostTypeEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.costTypeRemove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
