import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { BasisRoutingModule } from './basis-routing.module';
import { BasisCustomerManagementListComponent } from './customer-management/list/list.component';
import { BasisCustomerManagementEditComponent } from './customer-management/edit/edit.component';
import { CustomerBindCompanyComponent } from './customer-management/bind-company/bind-company.component';
import { BasisGoodsListComponent } from './goods/list/list.component';
import { BasisGoodsEditComponent } from './goods/edit/edit.component';
import { BasisHospitalListComponent } from './hospital/list/list.component';
import { BasisHospitalEditComponent } from './hospital/edit/edit.component';
import { BasisRegionProvinceComponent } from './region/province/province.component';
import { BasisRegionCityComponent } from './region/city/city.component';
import { BasisRegionDistrictComponent } from './region/district/district.component';
import { BasisDrugStoreListComponent } from './drug-store/list/list.component';
import { BasisDrugStoreEditComponent } from './drug-store/edit/edit.component';
import { BasisDeptGoodsListComponent } from './dept-goods/list/list.component';
import { BasisDeptGoodsEditComponent } from './dept-goods/edit/edit.component';
import { BasisGoodsInfoListComponent } from './goods-info/list/list.component';
import { MainDataBindTerminalComponent } from './goods-info/bind-terminal/bind-terminal.component';
import { BasisGoodsInfoEditComponent } from './goods-info/edit/edit.component';
import { BasisAliasTypeComponent } from './alias-type/list/alias-type.component';
import { BasisAliasTypeEditComponent } from './alias-type/edit/edit.component';
import { BasisAliasListComponent } from './alias-list/list/alias-list.component';
import { BasisAliasListEditComponent } from './alias-list/edit/edit.component';
import { BasisCourierCompanyComponent } from './courier-company/list/courier-company.component';
import { BasisCourierCompanyEditComponent } from './courier-company/edit/edit.component';
import { BasisAttachFileComponent } from './attach-file/list/attach-file.component';
import { BasisCustomerManagementViewComponent } from './customer-management/view/view.component';
import { BasisHospitalViewComponent } from './hospital/view/view.component';
import { BasisDrugStoreViewComponent } from './drug-store/view/view.component';
import { BasisGoodsTaxrateComponent } from './goods/taxrate/taxrate.component';
import { BasisCategoryListComponent } from './category/list/list.component';
import { BasisCategoryEditComponent } from './category/edit/edit.component';
import { BasisGoodsInfoBusinessWhiteComponent } from './goods-info/business-white/business-white.component';
import { BasisGoodsInfoBusinessWhiteAddComponent } from './goods-info/business-white-add/business-white-add.component';
import { BasisGoodsInfoBusinessProvinceComponent } from './goods-info/business-province/business-province.component';
import { BasisTerminalQuantityListComponent } from './terminal-quantity/list/list.component';
import { BasisTerminalQuantityEditComponent } from './terminal-quantity/edit/edit.component';
import { BasisPromoterManagementListComponent } from './promoter-management/list/list.component';
import { BasisPromoterManagementEditComponent } from './promoter-management/edit/edit.component';
import { BasisPromoterManagementViewComponent } from './promoter-management/view/view.component';
import { BasisPromoterManagementFavorComponent } from './promoter-management/favor/favor.component';
import { BasisPromoterManagementPromoterOperationListComponent } from './promoter-management/promoter-operation-list/promoter-operation-list.component';
import { BasisPromoterManagementShareComponent } from './promoter-management/share/share.component';
import { BasisGoodsInfoBatchBusinessWhiteComponent } from './goods-info/batch-business-white/batch-business-white.component';
import { BasisPromoterManagementPromoterMergeComponent } from './promoter-management/promoter-merge/promoter-merge.component';
import { BasisPromoterManagementBindCustomerComponent } from './promoter-management/bind-customer/bind-customer.component';
const COMPONENTS = [
  BasisCustomerManagementListComponent,
  BasisGoodsListComponent,
  BasisHospitalListComponent,
  BasisRegionProvinceComponent,
  BasisRegionCityComponent,
  BasisRegionDistrictComponent,
  BasisDrugStoreListComponent,
  BasisGoodsInfoListComponent,
  BasisDeptGoodsListComponent,
  BasisAliasTypeComponent,
  BasisAliasListComponent,
  BasisCourierCompanyComponent,
  BasisAttachFileComponent,
  BasisCategoryListComponent,
  BasisTerminalQuantityListComponent,
  BasisPromoterManagementListComponent
];
const COMPONENTS_NOROUNT = [
  BasisCustomerManagementEditComponent,
  CustomerBindCompanyComponent,
  BasisGoodsEditComponent,
  BasisHospitalEditComponent,
  BasisDrugStoreEditComponent,
  BasisGoodsInfoEditComponent,
  MainDataBindTerminalComponent,
  BasisDeptGoodsEditComponent,
  BasisAliasTypeEditComponent,
  BasisAliasListEditComponent,
  BasisCourierCompanyEditComponent,
  BasisCustomerManagementViewComponent,
  BasisHospitalViewComponent,
  BasisDrugStoreViewComponent,
  BasisGoodsTaxrateComponent,
  BasisCategoryEditComponent,
  BasisGoodsInfoBusinessWhiteComponent,
  BasisGoodsInfoBusinessWhiteAddComponent,
  BasisGoodsInfoBusinessProvinceComponent,
  BasisTerminalQuantityEditComponent,
  BasisPromoterManagementEditComponent,
  BasisPromoterManagementViewComponent,
  BasisPromoterManagementFavorComponent,
  BasisPromoterManagementPromoterOperationListComponent,
  BasisPromoterManagementShareComponent,
  BasisGoodsInfoBatchBusinessWhiteComponent,
  BasisPromoterManagementPromoterMergeComponent,
  BasisPromoterManagementBindCustomerComponent
];

@NgModule({
  imports: [
    SharedModule,
    BasisRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT,
})
export class BasisModule { }
