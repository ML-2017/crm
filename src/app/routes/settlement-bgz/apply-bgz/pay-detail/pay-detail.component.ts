import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SettlementApplyBgzEditPayDetailComponent } from '../edit-pay-detail/edit-pay-detail.component';

@Component({
  selector: 'app-settlement-apply-bgz-pay-detail',
  templateUrl: './pay-detail.component.html',
})
export class SettlementApplyBgzPayDetailComponent extends TableBasis implements OnInit {
  url: string = '/deposit/expend_detail/list';
  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号'
      }
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '日期', index: 'expend_time' },
    { title: '支出金额', index: 'money', key: 'money', statistical: {type: 'sum', currency: false } },
    { title: '摘要', index: 'abstract', render: 'abstract' },
    { title: '备注', index: 'remark', render: 'remark' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        { 
          text: '编辑', 
          iif: (item) => this.deepGet(item, '_auth.edit'), 
          click: (record) => {
            this.modal.create(SettlementApplyBgzEditPayDetailComponent, {record, settementId: this.listQueryParams.deposit_id}, {size:'md'}).subscribe(() => this.reload());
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

  ngOnInit(): void {
    this.STConfig.scroll = "1100px";
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementApplyBgzEditPayDetailComponent, { i: { id: 0 }, settementId: this.listQueryParams.deposit_id }, {size: 'md'})
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.expendDtlRemove(this.deepGet(this, 'record.id'), ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
