import { Component, OnInit, Injector } from '@angular/core';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyBgzEditCostDetailComponent } from '../edit-cost-detail/edit-cost-detail.component';
import { KaCostPrint } from '../../../../shared/prints-tpl/js-ka-cost/ka-cost.print';

@Component({
  selector: 'app-settlement-apply-bgz-cost-detail',
  templateUrl: './cost-detail.component.html',
})
export class SettlementApplyBgzCostDetailComponent extends TableBasis implements OnInit {
  url: string = '/deposit/fee_detail/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {placeholder: '请输入ID'},
      }
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '科目名称', index: 'type_name' },
    { title: '方盛承担费用', index: 'company_fee', key: 'company_fee', statistical: {type: 'sum', currency: false } },
    { title: '部门承担费用', index: 'dept_fee', key: 'dept_fee', statistical: {type: 'sum', currency: false } },
    { title: '费用承担情况', index: 'fee_memo', render: 'fee_memo' },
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
            this.modal.create(SettlementApplyBgzEditCostDetailComponent, {
              record,
              settementId: this.listQueryParams.deposit_id
            }, {size: 'md'}).subscribe(() => this.reload());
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
    this.STConfig.scroll = '1100px';
    this.STConfig.ps = 100;
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementApplyBgzEditCostDetailComponent, { i: { id: 0 }, settementId: this.listQueryParams.deposit_id }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 打印
   * @param {any} item 行数据
   */
  printer(item: any): void {
    this.modal.createStatic(KaCostPrint, {extraData: item, printParams: {type: 3, model_id: item.main.id}}, {
      size: 'md',
      modalOptions: { nzTitle: `打印-费用明细` },
    }).subscribe();
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.costDtlRemove(this.deepGet(this, 'record.id'), ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
