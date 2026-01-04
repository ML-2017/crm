import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-settlement-apply-apply-unsettled',
  templateUrl: './apply-unsettled.component.html',
})
export class SettlementApplyApplyUnsettledComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/fhd/unsettled_back';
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

  /** 未结算完发货单 */
  columns: STColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '区域经理', render: 'manager' },
    {
      title: '销售申请单', index: 'sale_request_id', type: 'link',
      click: (item) => {
        this.router.navigate(['/marketing/salereq', item.sale_request_id]);
      }
    },
    { title: '总金额', index: 'isum' },
    { title: '总数', index: 'iquantity' },
    { title: '一级已结', index: 'js_total_1' },
    { title: '一级预占', index: 'js_yz_total_1' },
    { title: '二级已结', index: 'js_total_2' },
    { title: '二级预占', index: 'js_yz_total_2' },
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  add(): void {
    // this.modal
    //   .createStatic(FormEditComponent, { i: { id: 0 } })
    //   .subscribe(() => this.st.reload());
  }

}
