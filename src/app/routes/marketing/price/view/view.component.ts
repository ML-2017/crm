import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { PriceService } from '../../../../service/price.service';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';

@Component({
  selector: 'app-marketing-price-view',
  templateUrl: './view.component.html',
  styleUrls: ['../price-view.less'],
})
export class MarketingPriceViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  priceReq: any;
  nest: Function = getNestAttribute;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '客户', index: 'customer.name' },
    { title: '货品', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '所属公司', index: 'goods.factory_name' },
    { title: '申请价', index: 'price' },
    { title: 'JS价', index: 'deal_price' },
    { title: '基础价', index: 'dept_goods.base_price', acl: { ability: ['goods.show_base_price'] } },
    { title: '价格类型', index: 'price_type_name' },
    { title: '创建人', index: 'creator.name' },
    { title: '最后修改人', index: 'updater.name' },
    { title: '生效时间', index: 'valid_at' },
  ];
  /** 客户 */
  customerColumns: SVColumn[] = [
    { title: 'ID', index: 'customer.id' },
    { title: '姓名', index: 'customer.name' },
    { title: '省份', index: 'customer.province_name' },
    { title: '城市', index: 'customer.city_name' },
    { title: '创建时间', index: 'customer.created_at' },
  ];
  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 申请单 */
  priceReqColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '审批', index: 'check.status' },
    { title: '申请价', index: 'price' },
    { title: 'JS价', index: 'deal_price' },
    { title: '基础价', index: 'dept_goods.base_price' },
    { title: '失效日期', index: 'price_expire' },
    { title: '价格类型', index: 'price_type_name' },
    { title: '创建人', index: 'creator.name' },
    { title: '创建时间', index: 'created_at' },
    { title: '最后修改人', index: 'updater.name' },
    { title: '最后修改时间', index: 'updated_at' },
    { title: '说明', index: 'memo' },
  ];

  constructor(
    private _priceService: PriceService,
    private _injector: Injector,
    private _commonService: CommonService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if(this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/price/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `客户价格单(${res.data.prev})`;
          }
        });
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/price/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `客户价格单(${res.data.next})`;
          }
        });
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/marketing/price/${this.record.id}`);
    if(window.location.hash.indexOf(this.record.id) != -1) {
      this.rts.title = `客户价格单(${this.record.id})`;
    }

    // 查看
    this.i = await this._priceService.view(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));

    // 查询历史记录
    this.priceReq = await this._priceService.getPriceRequestList({ customer_id: this.i.customer_id, goods_id: this.i.goods_id })
    .toPromise().then(res => res.data)
    .catch(error => console.error(error));
  }
}
