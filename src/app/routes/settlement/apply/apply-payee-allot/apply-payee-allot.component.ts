import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-settlement-apply-apply-payee-allot',
  templateUrl: './apply-payee-allot.component.html',
})
export class SettlementApplyApplyPayeeAllotComponent extends TableBasis implements OnInit {
  url: string = '/settlement/payment_allocation/list';
  record: any = {};
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      }
    }
  };
  /** 付款分配明细 */
  columns: STColumn[] = [
    { title: 'ID', sort: true, index: 'id' },
    { title: { text: 'JS细单ID', optionalHelp: '色块注解(红色为重复项)'}, index: 'settlement_dtl_id', render: 'repeat' },
    { title: '销售申请单', index: 'sale_request_id' },
    { title: 'ERP发货单', index: 'uf_dl_code' },
    { title: '发货单autoID', index: 'uf_dl_auto_id' },
    { title: '货品ID', index: 'goods_id' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_type' },
    { title: '批号', index: 'cbatch' },
    { title: '结算金额', sort: true, index: 'js_amount' },
    { title: '分配金额', sort: true, index: 'amount' },
    { title: '累计分配金额', sort: true, index: 'amount_sum' },
    { title: '付款ID', index: 'settlement_payment_id' },
    { title: '是否付款', index: 'pay_at', format: item => !!item.pay_at ? '已付款' : '未付款' },
    { title: '付款时间', sort: true, index: 'pay_at' },
  ];

  constructor(
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void { }

  /** 付款分配明细数据预处理 */
  payeeProcess = (data: STData[], oldData: any): STData[] => {
    this.st['_oldData'] = oldData;
    let i = 0;
    data.forEach((item) => {
      ++i;
      if(item.settlement_dtl_id == (data[i] && data[i].settlement_dtl_id)) {
        item.repeat = data[i].repeat = true;
      }
    });
    return data;
  }

  add(): void {
    // this.modal
    //   .createStatic(FormEditComponent, { i: { id: 0 } })
    //   .subscribe(() => this.st.reload());
  }

}
