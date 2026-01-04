import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { payerManagementListComponent } from './payer-management/list/list.component';
import { SgRecognitionAffirmFundListComponent } from './affirm-fund/list/list.component';
import { SgRecognitionAffirmFundViewComponent } from './affirm-fund/view/view.component';
import { SgRecognitionPaymentconfirmlistListListComponent } from './affirm-fund-list/list/list.component';
import { SgRecognitionBeginbalanceListComponent } from './beginbalance/list/list.component';
import { SgRecognitionBeginbalanceViewComponent } from './beginbalance/view/view.component';
import { SgTransfersMoneyTransferListComponent } from './transfer/list/list.component';
import { SgRecognitionTransferApplyListComponent } from './transfer-apply/list/list.component';
import { SgRecognitionRefundApplyListComponent } from './refund-apply/list/list.component';
import { SgRecognitionTransferApplyViewComponent } from './transfer-apply/view/view.component';
import { SgRecognitionRefundApplyViewComponent } from './refund-apply/view/view.component';


const routes: Routes = [
  {
    path: 'payer-management',
    data: { title: '打款人管理' },
    component: payerManagementListComponent,
  },
  {
    path: 'affirm-fund',
    data: { title: 'SG认款' },
    component: SgRecognitionAffirmFundListComponent,
  },
  { path: 'affirm-fund/:id', data: { title: 'SG认款-查看', reuse: true }, component: SgRecognitionAffirmFundViewComponent },
  {
    path: 'affirm-fund-list',
    data: { title: 'SG认款单列表' },
    component: SgRecognitionPaymentconfirmlistListListComponent,
  },
  { path: 'sg-beginbalance', data: { title: 'SG期初余额' }, component: SgRecognitionBeginbalanceListComponent },
  { path: 'sg-beginbalance/:id', data: { title: 'SG期初余额-查看', reuse: true }, component: SgRecognitionBeginbalanceViewComponent },
  { path: 'sg-transfer', data: { title: 'SG转款明细' }, component: SgTransfersMoneyTransferListComponent },
  { path: 'sg-transfer-apply', data: { title: 'SG转款申请' }, component: SgRecognitionTransferApplyListComponent },
  { path: 'sg-refund-apply', data: { title: 'SG退款申请' }, component: SgRecognitionRefundApplyListComponent },
  { path: 'sg-transfer-apply/:id', data: { title: 'SG转款申请-查看', reuse: true }, component: SgRecognitionTransferApplyViewComponent },
  { path: 'sg-refund-apply/:id', data: { title: 'SG退款申请-查看', reuse: true }, component: SgRecognitionRefundApplyViewComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SgRecognitionRoutingModule { }
