import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MarketingCustomerContactComponent } from './customer-contact/list/customer-contact.component';
import { MarketingVisitComponent } from './visit/list/visit.component';
import { MarketingPricereqComponent } from './pricereq/list/pricereq.component';
import { MarketingViewComponent } from './pricereq/view/view.component';
import { MarketingPriceListComponent } from './price/list/list.component';
import { MarketingPriceViewComponent } from './price/view/view.component';
import { MarketingSalereqListComponent } from './salereq/list/list.component';
import { MarketingSalereqViewComponent } from './salereq/view/view.component';
import { MarketingSaleagreementListComponent } from './saleagreement/list/list.component';
import { MarketingSaleagreementViewComponent } from './saleagreement/view/view.component';
import { MarketingDrugstorenetListComponent } from './drugstorenet/list/list.component';
import { MarketingHospitalnetListComponent } from './hospitalnet/list/list.component';
import { MarketingPostListComponent } from './post/list/list.component';
import { MarketingPostViewComponent } from './post/view/view.component';
import { MarketingSalerecordListComponent } from './salerecord/list/list.component';
import { MarketingSalerecordViewComponent } from './salerecord/view/view.component';
// import { MarketingSalerecordTransferComponent } from './salerecord/business-transfer/business-transfer.component';
import { MarketingInvoiceListComponent } from './invoice/list/list.component';
import { MarketingInvoiceHxComponent } from './invoice/hx/hx.component';
import { MarketingSalereqHxComponent } from './salereq/hx/hx.component';
import { MarketingInvoiceValueAdjustListComponent } from './invoice/value-adjust-list/value-adjust-list.component';
import { MarketingSalereqDetailListComponent } from './salereq/detail-list/detail-list.component';
import { MarketingSalerecordPromoterChangeListComponent } from './salerecord/promoter-change-list/promoter-change-list.component';
import { MarketingSalerecordPromoterRepeatListComponent } from './salerecord/promoter-repeat-list/promoter-repeat-list.component';
import { MarketingSalerecordPromoterNamesListComponent } from './salerecord/promoter-names-list/promoter-names-list.component';
import { MarketingSalerecordPromoterMobilesListComponent } from './salerecord/promoter-mobiles-list/promoter-mobiles-list.component';
import { MarketingSalerecordPromoterOperationListComponent } from './salerecord/promoter-operation-list/promoter-operation-list.component';
import { MarketingReceiptListComponent } from './receipt/list/list.component';
import { MarketingSaleagreementMothTaskComponent } from './saleagreement/moth-task/moth-task.component';
import { MarketingSaleagreementQuarterProgressComponent } from './saleagreement/quarter-progress/quarter-progress.component';
import { MarketingSalereqEditProvisAgreementComponent } from './salereq/edit-provis-agreement/edit-provis-agreement.component';
import { MarketingSaleagreementEditHospitalQuarterComponent } from './saleagreement/edit-hospital-quarter/edit-hospital-quarter.component';
import { MarketingSaleagreementHospitalQuarterComponent } from './saleagreement/hospital-quarter/hospital-quarter.component';
import { MarketingSaleagreementHospitalPromoteComponent } from './saleagreement/hospital-promote/hospital-promote.component';
// 新增收款人重复数据PX
import { MarketingSalerecordPromoterPayeeListComponent } from './salerecord/promoter-payee-list/promoter-payee-list.component';
// 新增终端备案PX
import { MarketingSalerecordPromoterPutRecordsComponent } from './salerecord/promoter-put-records/promoter-put-records.component';
import { MarketingUnderwritingTaskComponent } from './underwriting-task/list/underwriting-task.component';
import { MarketingUnderwritingTaskViewComponent } from './underwriting-task/view/view.component';
import { MarketingBorrowingAgreementComponent } from './borrowing-agreement/list/list.component';
import { MarketingEcommerceOrderComponent } from './e-commerce-order/list/list.component';
import { MarketingShipAddressListComponent } from './ship-address/list/list.component';

const routes: Routes = [
  {
    path: 'custom-contact',
    data: { title: '客户联系人' },
    component: MarketingCustomerContactComponent,
  },
  {
    path: 'visit',
    data: { title: '客户商机' },
    component: MarketingVisitComponent,
  },
  {
    path: 'pricereq',
    data: { title: '价格申请' },
    component: MarketingPricereqComponent,
  },
  {
    path: 'pricereq/:id',
    data: { title: '价格申请-查看', reuse: true },
    component: MarketingViewComponent,
  },
  {
    path: 'price',
    data: { title: '客户价格' },
    component: MarketingPriceListComponent,
  },
  {
    path: 'price/:id',
    data: { title: '客户价格-查看', reuse: true },
    component: MarketingPriceViewComponent,
  },
  {
    path: 'salereq',
    data: { title: '销售申请' },
    component: MarketingSalereqListComponent,
  },
  {
    path: 'salereq/:id',
    data: { title: '销售申请-查看', reuse: true },
    component: MarketingSalereqViewComponent,
  },
  {
    path: 'borrowing-agreement',
    data: { title: '借支协议' },
    component: MarketingBorrowingAgreementComponent,
  },
  {
    path: 'saleagreement',
    data: { title: '协议管理' },
    component: MarketingSaleagreementListComponent,
  },
  {
    path: 'business-manage/:id',
    data: { title: '商业公司协议列表', reuse: true },
    component: MarketingSaleagreementListComponent,
  },
  {
    path: 'saleagreement/:id',
    data: { title: '协议管理-查看', reuse: true },
    component: MarketingSaleagreementViewComponent,
  },
  {
    path: 'drugstorenet',
    data: { title: '药店网络' },
    component: MarketingDrugstorenetListComponent,
  },
  {
    path: 'hospitalnet',
    data: { title: '医院网络' },
    component: MarketingHospitalnetListComponent,
  },
  {
    path: 'post',
    data: { title: '快递信息' },
    component: MarketingPostListComponent,
  },
  {
    path: 'post/:id',
    data: { title: '快递信息-查看', reuse: true },
    component: MarketingPostViewComponent,
  },
  {
    path: 'salerecord',
    data: { title: '备案申请' },
    component: MarketingSalerecordListComponent,
  },
  {
    path: 'salerecord/:id',
    data: { title: '备案申请-查看', reuse: true },
    component: MarketingSalerecordViewComponent,
  },
  // {
  //   path: 'salerecord',
  //   // data: { title: '备案申请' },
  //   component: MarketingSalerecordTransferComponent,
  // },
  {
    path: 'invoice',
    data: { title: '发货单' },
    component: MarketingInvoiceListComponent,
  },
  { path: 'hx', component: MarketingInvoiceHxComponent },
  { path: 'hx', component: MarketingSalereqHxComponent },
  {
    path: 'value-adjust-list',
    component: MarketingInvoiceValueAdjustListComponent,
  },
  { path: 'detail-list', component: MarketingSalereqDetailListComponent },
  {
    path: 'promoter-change-list',
    component: MarketingSalerecordPromoterChangeListComponent,
  },
  {
    path: 'promoter-repeat-list',
    component: MarketingSalerecordPromoterRepeatListComponent,
  },
  {
    path: 'promoter-names-list',
    component: MarketingSalerecordPromoterNamesListComponent,
  },
  {
    path: 'promoter-mobiles-list',
    component: MarketingSalerecordPromoterMobilesListComponent,
  },
  {
    path: 'promoter-operation-list',
    component: MarketingSalerecordPromoterOperationListComponent,
  },
  {
    path: 'receipt',
    data: { title: '发票管理' },
    component: MarketingReceiptListComponent,
  },
  { path: 'moth-task', component: MarketingSaleagreementMothTaskComponent },
  {
    path: 'quarter-progress',
    component: MarketingSaleagreementQuarterProgressComponent,
  },
  {
    path: 'edit-provis-agreement',
    component: MarketingSalereqEditProvisAgreementComponent,
  },
  {
    path: 'edit-hospital-quarter',
    component: MarketingSaleagreementEditHospitalQuarterComponent,
  },
  {
    path: 'hospital-quarter',
    component: MarketingSaleagreementHospitalQuarterComponent,
  },
  {
    path: 'hospital-promote',
    component: MarketingSaleagreementHospitalPromoteComponent,
  },
  {
    path: 'promoter-payee-list',
    component: MarketingSalerecordPromoterPayeeListComponent,
  },
  {
    path: 'promoter-put-records',
    component: MarketingSalerecordPromoterPutRecordsComponent,
  },
  {
    path: 'underwriting-task',
    data: { title: '包销任务单' },
    component: MarketingUnderwritingTaskComponent,
  },
  {
    path: 'underwriting-task/:id',
    data: { title: '包销任务单-查看', reuse: true },
    component: MarketingUnderwritingTaskViewComponent,
  },
  {
    path: 'e-commerce-order',
    data: { title: '电商订单' },
    component: MarketingEcommerceOrderComponent,
  },
  {
    path: 'ship-address',
    data: { title: '发货地址申请' },
    component: MarketingShipAddressListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MarketingRoutingModule { }
