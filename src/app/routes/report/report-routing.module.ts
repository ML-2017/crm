import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ReportSaleReqDetailListComponent } from './saleReqDetail/list/list.component';
import { ReportVisitMonthListComponent } from './visitMonth/list/list.component';
import { ReportVisitWeekListComponent } from './visitWeek/list/list.component';
import { ReportPostListComponent } from './post/list/list.component';
import { ReportSaleRecordDetailListComponent } from './saleRecordDetail/list/list.component';
import { ReportYjsmxbListComponent } from './yjsmxb/list/list.component';
import { ReportFhdhkjsbListComponent } from './fhdhkjsb/list/list.component';
import { ReportSendoutListComponent } from './sendout/list/list.component';
import { ReportMailingInfoListComponent } from './mailing-info/list/list.component';
import { ReportCostsummaryListComponent } from './costsummary/list/list.component';
import { ReportSaleagreementDetailComponent } from './saleagreement-detail/saleagreement-detail.component';
import { ReportFhdhxDetailComponent } from './fhdhx-detail/fhdhx-detail.component';
import { ReportInvoiceDiscountDetailListComponent } from './invoiceDiscount-detail/list/list.component';
import { ReportPaymentDetailListComponent } from './payment-detail/list/list.component';
import { ReportCdPoundageDetailListComponent } from './cd-poundage-detail/list/list.component';
import { ReportCostDetailListComponent } from './cost-detail/list/list.component';
import { ReportShouldSettleDetailListComponent } from './should-settle-detail/list/list.component';
import { ReportFinishsettleDetailListComponent } from './finish-settle-detail/list/list.component';
import { ReportAccrualDtlComponent } from './accrual/dtl/dtl.component';
import { ReportAccrualListComponent } from './accrual/list/list.component';
import { ReportWagesListComponent } from './wages/list/list.component';
import { ReportWagesDtlComponent } from './wages/dtl/dtl.component';
import { ReportCommerceStockListComponent } from './commerce-stock/list/list.component';
import { ReportDispatchCloseFormComponent } from './dispatch-close-form/list/list.component';
import { ReportDispatchScoreFormComponent } from './dispatch-score-form/list/list.component';
import { ReportYjsmxbjcListComponent } from './yjsmxbjc/list/list.component';
import { ReportFhdhkjsbjcListComponent } from './fhdhkjsbjc/list/list.component';
import { ReportFundBalanceListComponent } from './fund-balance/list/list.component';
import { ReportHkhxDetailComponent } from './hkhx-detail/list/list.component';
import { ReportSaleReqDetailStairListComponent } from './sale-req-detail-stair/list/list.component';
import { ReportAccountForSalesListComponent } from './accountForSales/list/list.component';


const routes: Routes = [
  {
    path: 'sale_req_detail',
    data: { title: '销售明细' },
    component: ReportSaleReqDetailListComponent,
  },
  {
    path: 'sale_req_detail_stair',
    data: { title: '销售明细(一级经销商)' },
    component: ReportSaleReqDetailStairListComponent,
  },
  {
    path: 'visit_month',
    data: { title: '商机统计(月)' },
    component: ReportVisitMonthListComponent,
  },
  {
    path: 'visit_week',
    data: { title: '商机统计(周)' },
    component: ReportVisitWeekListComponent,
  },
  {
    path: 'post',
    data: { title: '快递明细表' },
    component: ReportPostListComponent,
  },
  {
    path: 'sale_record_detail',
    data: { title: '备案明细表' },
    component: ReportSaleRecordDetailListComponent,
  },
  {
    path: 'yjsmxb',
    data: { title: '已JS明细表' },
    component: ReportYjsmxbListComponent,
  },
  {
    path: 'fhdhkjsb',
    data: { title: '发货单回款JS表' },
    component: ReportFhdhkjsbListComponent,
  },
  {
    path: 'sendout',
    data: { title: 'ERP发货' },
    component: ReportSendoutListComponent,
  },
  {
    path: 'mailing_info',
    data: { title: '邮寄资料汇总' },
    component: ReportMailingInfoListComponent,
  },
  {
    path: 'costsummary',
    data: { title: '快递费用汇总' },
    component: ReportCostsummaryListComponent,
  },
  {
    path: 'saleagreement_detail',
    data: { title: '协议明细表' },
    component: ReportSaleagreementDetailComponent,
  },
  {
    path: 'fhdhx-detail',
    data: { title: '货款核销汇总表' },
    component: ReportFhdhxDetailComponent,
  },
  {
    path: 'invoice_discount_detail',
    data: { title: '票折明细表' },
    component: ReportInvoiceDiscountDetailListComponent,
  },
  {
    path: 'payment-detail',
    data: { title: 'JS收支明细表' },
    component: ReportPaymentDetailListComponent,
  },
  {
    path: 'cd-poundage-detail',
    data: { title: '承兑手续费明细表' },
    component: ReportCdPoundageDetailListComponent,
  },
  {
    path: 'cost-detail',
    data: { title: '费用明细表' },
    component: ReportCostDetailListComponent,
  },
  {
    path: 'should-settle-detail',
    data: { title: '应结明细表' },
    component: ReportShouldSettleDetailListComponent,
  },
  {
    path: 'finish-settle-detail',
    data: { title: '已结明细表(KA/jbb)' },
    component: ReportFinishsettleDetailListComponent,
  },
  {
    path: 'accrual',
    data: { title: '推广费计提表' },
    component: ReportAccrualListComponent,
  },
  {
    path: 'accrual/:id',
    data: { title: '推广费计提', reuse: true },
    component: ReportAccrualDtlComponent,
  },
  {
    path: 'wages',
    data: { title: '工资统计表' },
    component: ReportWagesListComponent,
  },
  {
    path: 'wages/:id',
    data: { title: '工资统计', reuse: true },
    component: ReportWagesDtlComponent,
  },
  {
    path: 'commerce-stock',
    data: { title: '商业库存报表' },
    component: ReportCommerceStockListComponent,
  },
  {
    path: 'dispatch-close-form',
    data: { title: '发货单关闭记录表' },
    component: ReportDispatchCloseFormComponent,
  },
  {
    path: 'dispatch-score-form',
    data: { title: '发货单调整分值记录表' },
    component: ReportDispatchScoreFormComponent,
  },
  {
    path: 'yjsmxbjc',
    data: { title: '已JS明细表(集采)' },
    component: ReportYjsmxbjcListComponent,
  },
  {
    path: 'fhdhkjsbjc',
    data: { title: '发货单回款JS表(集采)' },
    component: ReportFhdhkjsbjcListComponent,
  },
  { path: 'fund-balance', data: { title: 'SG资金余额表' }, component: ReportFundBalanceListComponent },
  { path: 'hkhx-detail', data: { title: '货款核销明细表（一级经销商）' }, component: ReportHkhxDetailComponent },
  { path: 'account-for-sales', data: { title: '销售明细表(一级经销商)' }, component: ReportAccountForSalesListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportRoutingModule { }
