import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-price-affect-data',
  templateUrl: './affect-data.component.html',
  styleUrls: ['../price-view.less'],
})
export class MarketingPriceAffectDataComponent extends TableBasis implements OnInit {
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
    { title: '客户价格ID', index: 'id' },
    { title: '所属公司', index: 'goods.sys_company_name' },
    { title: '客户', index: 'customer', render: 'customer' },
    { title: '部门信息', index: 'dept', render: 'dept' },
    { title: '货品名称', index: 'goods', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    {
      title: '价格类型', index: 'price_type_name',
    },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '原JS价', index: 'deal_price' },
    { title: '调整后JS价', index: 'adjusted_deal_price', render: 'adjusted_deal_price' },
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/price/select?dept_goods_id=${this.record.dept_goods_id}`
  }

  /**计算价格 */
  getAdjustedDealPrice(price1, price2) {
    return (Number(price1) + Number(price2)).toFixed(3)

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
