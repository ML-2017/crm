import { Component, OnInit, AfterViewInit, Injector, ViewChild, ViewContainerRef } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { merge } from 'lodash';
import { CommonService } from '../../../../service/common.service';
import { CustomerContactService } from '../../../../service/customer-contact.service';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { BasisCustomerManagementEditComponent } from '../edit/edit.component';
// 接口描述
import { SVColumn } from '../../../../interface/component/sv.interface';
// 关联模块
import { MarketingCustomerContactComponent } from '../../../marketing/customer-contact/list/customer-contact.component';
import { MarketingPricereqComponent } from '../../../marketing/pricereq/list/pricereq.component';
import { MarketingPriceListComponent } from '../../../marketing/price/list/list.component';
import { MarketingVisitComponent } from '../../../marketing/visit/list/visit.component';
import { MarketingSalerecordListComponent } from '../../../marketing/salerecord/list/list.component';
import { MarketingSalereqListComponent } from '../../../marketing/salereq/list/list.component';
import { MarketingSaleagreementListComponent } from '../../../marketing/saleagreement/list/list.component';
import { SettlementApplyListComponent } from '../../../settlement/apply/list/list.component';
import { RecognitionPaymentconfirmlistListComponent } from '../../../recognition/paymentconfirmitem/list/list.component';
import { RecognitionHonorcheckitemListComponent } from '../../../recognition/honorcheckitem/list/list.component';
import { RecognitionBeginbalanceListComponent } from '../../../recognition/beginbalance/list/list.component';
import { TransfersMoneyTransferListComponent } from '../../../transfers-money/transfer/list/list.component';
import { BondListListComponent } from '../../../bond/list/list/list.component';
import { BasisPromoterManagementListComponent } from '../../promoter-management/list/list.component';

import { MarketingCustomerContactEditComponent } from '../../../marketing/customer-contact/edit/edit.component';
import { MarketingPricereqEditComponent } from '../../../marketing/pricereq/edit/edit.component';
import { MarketingVisitEditComponent } from '../../../marketing/visit/edit/edit.component';
import { MarketingSalereqEditComponent } from '../../../marketing/salereq/edit/edit.component';
import { MarketingSaleagreementEditComponent } from '../../../marketing/saleagreement/edit/edit.component';
import { BasisPromoterManagementEditComponent } from '../../promoter-management/edit/edit.component';

@Component({
  selector: 'app-basis-customer-management-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class BasisCustomerManagementViewComponent extends ViewBasis implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  /** 关联模块数据 */
  relations: any;
  /** 相关模块标签序号 */
  tabsIndex: number = 0;

  // 从模板视图中获取匹配的元素
  @ViewChild('contactContainer', { read: ViewContainerRef, static: true }) contactContainer: ViewContainerRef;
  @ViewChild('pricereqContainer', { read: ViewContainerRef, static: true }) pricereqContainer: ViewContainerRef;
  @ViewChild('priceContainer', { read: ViewContainerRef, static: true }) priceContainer: ViewContainerRef;
  @ViewChild('visitContainer', { read: ViewContainerRef, static: true }) visitContainer: ViewContainerRef;
  @ViewChild('salerecordContainer', { read: ViewContainerRef, static: true }) salerecordContainer: ViewContainerRef;
  @ViewChild('salereqContainer', { read: ViewContainerRef, static: true }) salereqContainer: ViewContainerRef;
  @ViewChild('settlementApplyContainer', { read: ViewContainerRef, static: true }) settlementApplyContainer: ViewContainerRef;
  @ViewChild('saleagreementContainer', { read: ViewContainerRef, static: true }) saleagreementContainer: ViewContainerRef;
  @ViewChild('paymentconfirmContainer', { read: ViewContainerRef, static: true }) paymentconfirmContainer: ViewContainerRef;
  @ViewChild('honorcheckitemContainer', { read: ViewContainerRef, static: true }) honorcheckitemContainer: ViewContainerRef;
  @ViewChild('transferPaymentContainer', { read: ViewContainerRef, static: true }) transferPaymentContainer: ViewContainerRef;
  @ViewChild('beginbalanceContainer', { read: ViewContainerRef, static: true }) beginbalanceContainer: ViewContainerRef;
  @ViewChild('bondListconfirmContainer', { read: ViewContainerRef, static: true }) bondListconfirmContainer: ViewContainerRef;
  @ViewChild('promoterManagementContainer', { read: ViewContainerRef, static: true }) promoterManagementContainer: ViewContainerRef;

  /** 基础信息 */
  headerColumn: SVColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '客户名称', index: 'name' },
    { title: '身份证号码', index: 'idcard' },
    { title: '业务省份', index: 'province_name' },
    { title: '业务城市', index: 'city_name' },
    { title: '公司省份', index: 'reg_province_name' },
    { title: '客户性质', index: 'type_name' },
    { title: '代理人性质', index: 'agent_type_name' },
    { title: '业务性质', index: 'business_type_name' },
    { title: '来源', index: 'source_name' },
    { title: '网络终端', index: 'terminal_name' },
    { title: '网络状况', index: 'desc' },
    { title: '学术水平', index: 'level' },
    { title: '状态', index: 'status', render: 'status' },
    { title: '绑定ERP业务员', index: 'operator.name', render: 'operator' },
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
    private _customer: CustomerManagementService,
    private _contact: CustomerContactService,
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
    this.modal.create(BasisCustomerManagementEditComponent, { record: this.record }, { size: 'md' }).subscribe((boolean) => {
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
    this._commonService.onPage(`/customer/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/customer/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 清除所有关联模块 */
  clearModules(): void {
    this.contactContainer.clear();
    this.pricereqContainer.clear();
    this.priceContainer.clear();
    this.visitContainer.clear();
    this.salerecordContainer.clear();
    this.salereqContainer.clear();
    this.settlementApplyContainer.clear();
    this.saleagreementContainer.clear();
    this.paymentconfirmContainer.clear();
    this.honorcheckitemContainer.clear();
    this.transferPaymentContainer.clear();
    this.beginbalanceContainer.clear()
    this.bondListconfirmContainer.clear();
    this.promoterManagementContainer.clear();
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
        if (this.contactContainer.get(0) == null) {
          const contact = this.contactContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(MarketingCustomerContactComponent)
          );
          contact.instance.listQueryParams['customer_id'] = contact.instance.STConfig.req.params['customer_id'] = this.record.id;
          contact.instance.add = () => {
            this.modal.createStatic(MarketingCustomerContactEditComponent, {
              i: { id: 0, customer_id: this.i.id, customer: this.i }
            }, { size: 'md' }).subscribe(() => contact.instance.st.reload());
          };
        }
        break;
      case 1:
        if (this.pricereqContainer.get(0) == null) {
          const pricereq = this.pricereqContainer.createComponent(this.factoryResolver.resolveComponentFactory(MarketingPricereqComponent));
          pricereq.instance.listQueryParams['customer_id'] = pricereq.instance.STConfig.req.params['customer_id'] = this.record.id;
          pricereq.instance.add = () => {
            this.modal.createStatic(MarketingPricereqEditComponent, {
              i: { id: 0, customer_id: this.i.id, customer: this.i }
            }, { size: 'md' }).subscribe(() => pricereq.instance.st.reload());
          };
        }
        break;
      case 2:
        if (this.priceContainer.get(0) == null) {
          const price = this.priceContainer.createComponent(this.factoryResolver.resolveComponentFactory(MarketingPriceListComponent));
          price.instance.listQueryParams['customer_id'] = price.instance.STConfig.req.params['customer_id'] = this.record.id;
        }
        break;
      case 3:
        if (this.visitContainer.get(0) == null) {
          const visit = this.visitContainer.createComponent(this.factoryResolver.resolveComponentFactory(MarketingVisitComponent));
          visit.instance.listQueryParams['customer_id'] = visit.instance.STConfig.req.params['customer_id'] = this.record.id;
          visit.instance.add = () => {
            this.modal.createStatic(MarketingVisitEditComponent, {
              i: { id: 0, customer_id: this.i.id, customer: this.i }
            }, { size: 'md' }).subscribe(() => visit.instance.st.reload());
          };
        }
        break;
      case 4:
        if (this.salerecordContainer.get(0) == null) {
          const salerecord = this.salerecordContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(MarketingSalerecordListComponent)
          );
          salerecord.instance.listQueryParams['customer_id'] = salerecord.instance.STConfig.req.params['customer_id'] = this.record.id;
        }
        break;
      case 5:
        if (this.salereqContainer.get(0) == null) {
          const salereq = this.salereqContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(MarketingSalereqListComponent)
          );
          salereq.instance.listQueryParams['customer_id'] = salereq.instance.STConfig.req.params['customer_id'] = this.record.id;
          salereq.instance.add = () => {
            this.modal.createStatic(MarketingSalereqEditComponent, {
              i: { id: 0 }, customer: this.i
            }, { size: 'md' }).subscribe(() => salereq.instance.st.reload());
          };
        }
        break;
      case 6:
        if (this.settlementApplyContainer.get(0) == null) {
          const settlementApply = this.settlementApplyContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(SettlementApplyListComponent)
          );
          settlementApply.instance.listQueryParams['customer_id'] =
            settlementApply.instance.STConfig.req.params['customer_id'] = this.record.id;
        }
        break;
      case 7:
        if (this.saleagreementContainer.get(0) == null) {
          const saleagreement = this.saleagreementContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(MarketingSaleagreementListComponent)
          );
          saleagreement.instance.listQueryParams['customer_id'] =
            saleagreement.instance.STConfig.req.params['customer_id'] = this.record.id;
          saleagreement.instance.add = () => {
            this.modal.createStatic(MarketingSaleagreementEditComponent, {
              i: { id: 0, customer_id: this.i.id, customer: this.i }
            }, { size: 'md' }).subscribe(() => saleagreement.instance.st.reload());
          };
        }
        break;
      case 8:
        if (this.paymentconfirmContainer.get(0) == null) {
          const paymentconfirm = this.paymentconfirmContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(RecognitionPaymentconfirmlistListComponent)
          );
          paymentconfirm.instance.listQueryParams['operator_id'] =
            paymentconfirm.instance.STConfig.req.params['operator_id'] = this.i && this.i.operator ? this.i.operator.id : 99999;
        }
        break;
      case 9:
        if (this.honorcheckitemContainer.get(0) == null) {
          const honorcheckitem = this.honorcheckitemContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(RecognitionHonorcheckitemListComponent)
          );
          honorcheckitem.instance.listQueryParams['operator_id'] =
            honorcheckitem.instance.STConfig.req.params['operator_id'] = this.i && this.i.operator ? this.i.operator.id : 99999;
        }
        break;
      case 10:
        if (this.transferPaymentContainer.get(0) == null) {
          const transferPayment = this.transferPaymentContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(TransfersMoneyTransferListComponent)
          );
          transferPayment.instance.listQueryParams['operator_name'] =
            transferPayment.instance.STConfig.req.params['operator_name'] = this.i && this.i.operator ? this.i.operator.name : ''
        }
        break;
      case 11:
        if (this.beginbalanceContainer.get(0) == null) {
          const beginbalance = this.beginbalanceContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(RecognitionBeginbalanceListComponent)
          );
          beginbalance.instance.listQueryParams['operator_name'] =
            beginbalance.instance.STConfig.req.params['operator_name'] = this.i && this.i.operator ? this.i.operator.name : ''
        }
        break;
      case 12:
        if (this.bondListconfirmContainer.get(0) == null) {
          const bondListconfirm = this.bondListconfirmContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(BondListListComponent)
          );
          bondListconfirm.instance.listQueryParams['operator_name'] =
            bondListconfirm.instance.STConfig.req.params['operator_name'] = this.i && this.i.operator ? this.i.operator.name : ''
        }
        break;
      case 13:
        if (this.promoterManagementContainer.get(0) == null) {
          const promoterManagement = this.promoterManagementContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(BasisPromoterManagementListComponent)
          );
          promoterManagement.instance.listQueryParams['customer_id'] =
            promoterManagement.instance.STConfig.req.params['customer_id'] = this.record.id;
          promoterManagement.instance.add = () => {
            this.modal.createStatic(BasisPromoterManagementEditComponent, {
              i: { id: 0, customers: [this.i] }
            }, { size: 'md' }).subscribe(() => promoterManagement.instance.st.reload());
          };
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
    this.updatedUrlParams(`/basis/customer-management/${this.record.id}`);
    this.clearModules();
    this.createModule(this.tabsIndex);
    // 查看
    this.i = await this._customer.view(this.record.id)
      .toPromise()
      .then(res => {
        this.relations = res['relations'];
        return res.data;
      }).catch(error => console.error(error));
  }
}
