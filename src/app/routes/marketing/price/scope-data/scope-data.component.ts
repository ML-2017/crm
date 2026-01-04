import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-price-scope-data',
  templateUrl: './scope-data.component.html',
  styleUrls: ['../price-view.less'],
})
export class MarketingPriceScopeDataComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  /** 请求参数配置 */
  params: any = {
    dept_name: '',
    goods_id: '',
    goods_name: '',
    goods_type: '',
  };

  columns: STColumn[] = [
    { title: '客户价格ID', index: 'price_id' },
    { title: '所属公司', index: 'price.goods.sys_company_name' },
    { title: '客户', index: 'customer', render: 'customer' },
    { title: '部门信息', index: 'dept', render: 'dept' },
    { title: '货品名称', index: 'goods', render: 'goods' },
    { title: '货品规格', index: 'price.goods.type' },
    {
      title: '价格类型', index: 'price.price_type_name',
    },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '原JS价', index: 'old_deal_price' },
    { title: '调整后JS价', index: 'adjusted_deal_price' },
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/price/adjust/data/list?price_adjust_log_id=${this.record.id}`
  }

  searchFrom() {
    this.params.pi = 1
    this.listQueryParams = Object.assign({}, this.listQueryParams, this.params);
    this.reload()
  }
  searchReset() {
    this.params.dept_name = ""
    this.params.goods_id = ""
    this.params.goods_name = ""
    this.params.goods_type = ""
    this.params.pi = 1
    this.listQueryParams = this.params
    this.reload()
  }

}
