import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-obtain-fund-balance-detail',
  templateUrl: './detail.component.html',
})
export class ObtainFundBalanceDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  type: string
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '来源单据名称', index: 'type_name' },
    { title: '来源单号', index: 'id', render: 'id' },
    { title: '单据状态', index: '_flow.status_name' },
    { title: '申请日期', index: 'created_at' },
    { title: '金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '区域经理', index: 'users.name' },
    { title: '部门名称', index: 'depts.name' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    if (this.type === 'balance') {
      this.url = '/balance/getWaitOutList'
    } else {
      this.url = '/sg_balance/getWaitOutList'
    }
    this.STConfig.req.params = this.record

  }

  // 跳转
  goDetail(item: any) {
    // 定义类型与路由的映射关系
    const routeMap: Record<number, { path: string; queryKey: string }> = {
      1: { path: '/transfers/customer-payment', queryKey: 'keyword' },
      2: { path: '/transfers/transfer-payment', queryKey: 'keyword' },
      3: { path: '/transfers/sale-payment', queryKey: 'keyword' },
      4: { path: '/transfers/money-turn-margin', queryKey: 'keyword' },
      5: { path: '/transfers/margin-turn-money', queryKey: 'keyword' },
      6: { path: '/transfers/refundmment-bail', queryKey: 'keyword' },
      7: { path: '/sg-recognition/sg-transfer-apply', queryKey: 'id' },
      8: { path: '/sg-recognition/sg-refund-apply', queryKey: 'id' }
    };

    // 获取当前类型对应的路由配置
    const config = routeMap[item.type];

    // 如果存在对应配置则进行导航
    if (config) {
      this.router.navigate([config.path], {
        queryParams: { [config.queryKey]: item.id }
      });
    }

    this.nzmodal.destroy();
  }
}
