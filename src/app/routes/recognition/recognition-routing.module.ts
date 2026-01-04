import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RecognitionPaymentconfirmListComponent } from './paymentconfirm/list/list.component';
import { RecognitionPaymentconfirmViewComponent } from './paymentconfirm/view/view.component';
import { RecognitionHkhxListComponent } from './hkhx/list/list.component';
import { RecognitionBeginbalanceListComponent } from './beginbalance/list/list.component';
import { RecognitionBeginbalanceViewComponent } from './beginbalance/view/view.component';
import { RecognitionHonorcheckListComponent } from './honorcheck/list/list.component';
import { RecognitionHonorcheckViewComponent } from './honorcheck/view/view.component';
import { RecognitionPaymentconfirmlistListComponent } from './paymentconfirmitem/list/list.component';
import { RecognitionHonorcheckitemListComponent } from './honorcheckitem/list/list.component';
import { RecognitionReportXclbbListComponent } from './reportXclbb/list/list.component';
import { RecognitionJzdlbListComponent } from './jzdlb/list/list.component';
import { RecognitionZjyebListComponent } from './zjyeb/list/list.component';

const routes: Routes = [
  { path: 'paymentconfirm', data: {title: '电汇认款' }, component: RecognitionPaymentconfirmListComponent },
  { path: 'paymentconfirm/:id', data: {title: '电汇认款-查看', reuse: true }, component: RecognitionPaymentconfirmViewComponent },
  { path: 'hkhx', data: {title: '资金使用记录' }, component: RecognitionHkhxListComponent },
  { path: 'beginbalance', data: {title: '期初余额' }, component: RecognitionBeginbalanceListComponent },
  { path: 'beginbalance/:id', data: {title: '期初余额-查看', reuse: true }, component: RecognitionBeginbalanceViewComponent },
  { path: 'honorcheck', data: {title: '承兑认款' }, component: RecognitionHonorcheckListComponent },
  { path: 'honorcheck/:id', data: {title: '承兑认款-查看', reuse: true }, component: RecognitionHonorcheckViewComponent },
  { path: 'paymentconfirmlist', data: {title: '电汇认款列表' }, component: RecognitionPaymentconfirmlistListComponent },
  { path: 'honorcheckitem', data: {title: '承兑认款列表'}, component: RecognitionHonorcheckitemListComponent },
  { path: 'xclbb', data: {title: 'UF报表-现存量报表'}, component: RecognitionReportXclbbListComponent },
  { path: 'jzdlb', data: {title: 'UF报表-借支单列表'}, component: RecognitionJzdlbListComponent },
  { path: 'zjyeb', data: {title: 'UF报表-资金余额表'}, component: RecognitionZjyebListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecognitionRoutingModule { }
