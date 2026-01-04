import { Component, OnInit, AfterViewInit, Injector, ViewChild, ViewContainerRef } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { merge } from 'lodash';
import { CommonService } from '../../../../service/common.service';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { BasisPromoterManagementEditComponent } from '../edit/edit.component';
// 接口描述
import { SVColumn } from '../../../../interface/component/sv.interface';
// 关联模块
import { BasisCustomerManagementListComponent } from '../../../basis/customer-management/list/list.component';
import { BasisCustomerManagementEditComponent } from '../../../basis/customer-management/edit/edit.component';
import { MarketingSalerecordListComponent } from '../../../marketing/salerecord/list/list.component';
import { MarketingSalerecordEditComponent } from '../../../marketing/salerecord/edit/edit.component';
import { SettlementApplyListComponent } from '../../../settlement/apply/list/list.component';
import { SettlementApplyListEditComponent } from '../../../settlement/apply/edit/edit.component';
import { SettlementRestLogListComponent } from '../../../settlement/rest-log/list/list.component';
import { SettlementRestLogEditComponent } from '../../../settlement/rest-log/edit/edit.component';
import { SettlementJcApplyListComponent } from '../../../settlement-jc/apply/list/list.component';
import { SettlementJcApplyListEditComponent } from '../../../settlement-jc/apply/edit/edit.component';
import { SettlementApplyJcfFinalPaymentListComponent } from '../../../settlement-jc/final-payment/list/list.component';

@Component({
  selector: 'app-basis-promoter-management-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class BasisPromoterManagementViewComponent extends ViewBasis implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  /** 关联模块数据 */
  relations: any;
  /** 相关模块标签序号 */
  tabsIndex: number = 0;

  // 从模板视图中获取匹配的元素
  @ViewChild('customerContainer', { read: ViewContainerRef, static: true }) customerContainer: ViewContainerRef;
  @ViewChild('salerecordContainer', { read: ViewContainerRef, static: true }) salerecordContainer: ViewContainerRef;
  @ViewChild('settlementContainer', { read: ViewContainerRef, static: true }) settlementContainer: ViewContainerRef;
  @ViewChild('restLogContainer', { read: ViewContainerRef, static: true }) restLogContainer: ViewContainerRef;
  @ViewChild('settlementJcContainer', { read: ViewContainerRef, static: true }) settlementJcContainer: ViewContainerRef;
  @ViewChild('settlementJcFinalPaymentContainer', { read: ViewContainerRef, static: true }) settlementJcFinalPaymentContainer: ViewContainerRef;

  /** 基础信息 */
  headerColumn: SVColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '姓名', index: 'name' },
    { title: '省份', index: 'province.name' },
    { title: '手机号', index: 'mobile' },
    { title: '身份证号', index: 'id_card' },
    { title: '状态', index: 'status_text' },
    { title: '创建时间', index: 'created_at' },
    { title: '修改时间', index: 'updated_at' },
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

  constructor(
    private _commonService: CommonService,
    private _promoter: PromoterManagementService,
    private _injector: Injector,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  ngAfterViewInit(): void { }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(BasisPromoterManagementEditComponent, { record: this.record }, { size: 'md' }).subscribe((boolean) => {
      if (boolean) {
        this.initHttpRequest();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/promoter/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/promoter/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 清除所有关联模块 */
  clearModules(): void {
    this.customerContainer.clear();
    this.salerecordContainer.clear();
    this.settlementContainer.clear();
    this.restLogContainer.clear();
    this.settlementJcContainer.clear();
    this.settlementJcFinalPaymentContainer.clear();
  }

  /** 标签切换 */
  tabsChange(value): void {
    this.createModule(value);
  }

  /**
   * 创建相关模块
   * @param {number} 相关模块标签ID
   */
  createModule(value: number): void {
    switch (value) {
      case 0:
        if (this.customerContainer.get(0) == null) {
          const customer = this.customerContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(BasisCustomerManagementListComponent)
          );
          customer.instance.listQueryParams['promoter_id'] = customer.instance.STConfig.req.params['promoter_id'] = this.record.id;
          customer.instance.add = () => {
            this.modal.createStatic(BasisCustomerManagementEditComponent, {
              i: { id: 0 }, promoter_id: this.i.id
            }, { size: 'md' }).subscribe(() => customer.instance.st.reload());
          };
        }
        break;
      case 1:
        if (this.salerecordContainer.get(0) == null) {
          const salerecord = this.salerecordContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(MarketingSalerecordListComponent)
          );
          salerecord.instance.listQueryParams['promoter_id'] = salerecord.instance.STConfig.req.params['promoter_id'] = this.record.id;
          salerecord.instance.add = () => {
            this.modal.createStatic(MarketingSalerecordEditComponent, {
              i: { id: 0, promoter_id: this.i.id, promoter: this.i }
            }, { size: 'md' }).subscribe(() => salerecord.instance.st.reload());
          };
        }
        break;
      case 2:
        if (this.settlementContainer.get(0) == null) {
          const settlement = this.settlementContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(SettlementApplyListComponent)
          );
          settlement.instance.listQueryParams['promoter_id'] = settlement.instance.STConfig.req.params['promoter_id'] = this.record.id;
          settlement.instance.add = () => {
            this.modal.createStatic(SettlementApplyListEditComponent, {
              i: { id: 0 }, contact: this.i
            }, { size: 'md' }).subscribe(() => settlement.instance.st.reload());
          };
        }
        break;
      case 3:
        if (this.restLogContainer.get(0) == null) {
          const restLog = this.restLogContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(SettlementRestLogListComponent)
          );
          restLog.instance.listQueryParams['promoter_id'] = restLog.instance.STConfig.req.params['promoter_id'] = this.record.id;
          restLog.instance.add = () => {
            this.modal.createStatic(SettlementRestLogEditComponent, {
              i: { id: 0, promoter_id: this.i.id, promoter: this.i }
            }, { size: 'md' }).subscribe(() => restLog.instance.st.reload());
          };
        }
        break;
      case 4:
        if (this.settlementJcContainer.get(0) == null) {
          const settlementJc = this.settlementJcContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(SettlementJcApplyListComponent)
          );
          settlementJc.instance.listQueryParams['promoter_id'] = settlementJc.instance.STConfig.req.params['promoter_id'] = this.record.id;
          settlementJc.instance.add = () => {
            this.modal.createStatic(SettlementJcApplyListEditComponent, {
              i: { id: 0 }, promoter: this.i
            }, { size: 'md' }).subscribe(() => settlementJc.instance.st.reload());
          };
        }
        break;
      case 5:
        if (this.settlementJcFinalPaymentContainer.get(0) == null) {
          const settlementJcFinalPayment = this.settlementJcFinalPaymentContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(SettlementApplyJcfFinalPaymentListComponent)
          );
          settlementJcFinalPayment.instance.listQueryParams['promoter_id'] = settlementJcFinalPayment.instance.STConfig.req.params['promoter_id'] = this.record.id;
        }
        break;
      default:
        break;
    }
  }

  /** 改写父类加载方法 */
  restReload() {
    this.st.reload(this.getParams());
  }

  /** 改写父类搜索 */
  restInputSearch(item: { value: string, type: 'refurbish' | 'search' }): void {
    if (item.type === 'search') {
      this.params = merge({}, this.params, this.listQueryParams, { keyword: item.value });
      this.reload();
    } else if (item.type === 'refurbish') {
      this.st.reset();
    }
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/basis/promoter-management/${this.record.id}`);
    this.clearModules();
    this.createModule(this.tabsIndex);
    // 查看
    this.i = await this._promoter.view(this.record.id)
      .toPromise()
      .then(res => {
        this.relations = res['relations'];
        return res.data;
      }).catch(error => console.error(error));
  }
}
