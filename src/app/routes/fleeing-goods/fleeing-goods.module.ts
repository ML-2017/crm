import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { FleeingGoodsRoutingModule } from './fleeing-goods-routing.module';
import { FleeingGoodsApplyListComponent } from './apply/list/list.component';
import { FleeingGoodsApplyEditComponent } from './apply/edit/edit.component';
import { FleeingGoodsApplyUnactiveEditComponent } from './apply/unactive-edit/unactive-edit.component';
import { FleeingGoodsApplyAactiveEditComponent } from './apply/active-edit/active-edit.component';
import { FleeingGoodsApplyapplySplitOrderEditComponent } from './apply/split-order/split-order.component';
import { FleeingGoodsApplyViewComponent } from './apply/view/view.component';
import { FleeingGoodsDisposeListComponent } from './dispose/list/list.component';
import { FleeingGoodsDisposeViewComponent } from './dispose/view/view.component';
import { FleeingGoodsDisposeActiveEditComponent } from './dispose/active-edit/active-edit.component';
import { FleeingGoodsDisposeResultEditComponent } from './dispose/result-edit/result-edit.component';
import { FleeingGoodsDisposeFleeingGoodsAddComponent } from './dispose/fleeing-goods-add/fleeing-goods-add.component';
import { FleeingGoodsDisposeResultEditDtlComponent } from './dispose/result-edit-dtl/result-edit-dtl.component';

import { FleeingGoodsRegisterListComponent } from './register/list/list.component';



const COMPONENTS = [
  FleeingGoodsApplyListComponent,
  FleeingGoodsDisposeListComponent,
  FleeingGoodsRegisterListComponent
];
const COMPONENTS_NOROUNT = [
  FleeingGoodsApplyEditComponent,
  FleeingGoodsApplyViewComponent,
  FleeingGoodsDisposeViewComponent,
  FleeingGoodsApplyUnactiveEditComponent,
  FleeingGoodsApplyAactiveEditComponent,
  FleeingGoodsApplyapplySplitOrderEditComponent,
  FleeingGoodsDisposeActiveEditComponent,
  FleeingGoodsDisposeResultEditComponent,
  FleeingGoodsDisposeFleeingGoodsAddComponent,
  FleeingGoodsDisposeResultEditDtlComponent,
];

@NgModule({
  imports: [
    SharedModule,
    FleeingGoodsRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class FleeingGoodsModule { }
