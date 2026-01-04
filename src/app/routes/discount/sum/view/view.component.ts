import { Component, OnInit, AfterViewInit, Injector, ViewChild, ViewContainerRef, ComponentRef } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { STChange } from '@delon/abc';
import { CommonService } from '../../../../service/common.service';
import { DiscountService } from '../../../../service/discount.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { DiscountSumDtlListComponent } from '../dtl-list/dtl-list.component';

@Component({
  selector: 'app-discount-sum-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class DiscountSumViewComponent extends ViewBasis implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  detail: ComponentRef<DiscountSumDtlListComponent>;

  @ViewChild('st', { read: ViewContainerRef, static: false }) dtl: ViewContainerRef;

  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '部门', index: 'dept.id', render: 'dept' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '余额', index: 'balance' },
    { title: '创建日期', index: 'created_at' },
    { title: '最后更新', index: 'updated_at' },
  ]

  constructor(
    private _commonService: CommonService,
    private _injector: Injector,
    private _discountService: DiscountService,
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

  ngAfterViewInit(): void {}

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/ticket_discount/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `票折金额查看(${res.data.prev})`;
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
    this._commonService.onPage(`/ticket_discount/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `票折金额查看(${res.data.next})`;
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
    this.rts.title = `票折金额查看(${this.record.id})`;
    // 查看
    this.i = await this._discountService.view(this.record.id)
    .toPromise()
    .then(res => {
      setTimeout(() => {
        if(this.dtl.get(0) == null) {
          this.detail = this.dtl.createComponent(this.factoryResolver.resolveComponentFactory(DiscountSumDtlListComponent));
          this.detail.instance.record = res.data;
          this.detail.instance.listQueryParams = {ticket_discount_id: this.record.id};
          this.detail.instance.st.change.subscribe((change: STChange) => {
            if(change.type == 'pi') {
              this.refresh();
            }
          });
        }
      }, 1);
      return res && res.data;
    }).catch(error => console.error(error));
  }
}
