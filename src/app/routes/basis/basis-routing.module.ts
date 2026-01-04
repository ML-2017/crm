import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BasisCustomerManagementListComponent } from './customer-management/list/list.component';
import { BasisCustomerManagementViewComponent } from './customer-management/view/view.component';
import { BasisGoodsListComponent } from './goods/list/list.component';
import { BasisHospitalListComponent } from './hospital/list/list.component';
import { BasisHospitalViewComponent } from './hospital/view/view.component';
import { BasisRegionProvinceComponent } from './region/province/province.component';
import { BasisRegionCityComponent } from './region/city/city.component';
import { BasisRegionDistrictComponent } from './region/district/district.component';
import { BasisDrugStoreListComponent } from './drug-store/list/list.component';
import { BasisDrugStoreViewComponent } from './drug-store/view/view.component';
import { BasisGoodsInfoListComponent } from './goods-info/list/list.component';
import { BasisDeptGoodsListComponent } from './dept-goods/list/list.component';
import { BasisAliasTypeComponent } from './alias-type/list/alias-type.component';
import { BasisAliasListComponent } from './alias-list/list/alias-list.component';
import { BasisCourierCompanyComponent } from './courier-company/list/courier-company.component';
import { BasisAttachFileComponent } from './attach-file/list/attach-file.component';
import { BasisCategoryListComponent } from './category/list/list.component';
import { BasisTerminalQuantityListComponent } from './terminal-quantity/list/list.component';
import { BasisPromoterManagementListComponent } from './promoter-management/list/list.component';
import { BasisPromoterManagementViewComponent } from './promoter-management/view/view.component';

const routes: Routes = [
  { path: 'customer-management', data: { title: '客户管理', reuse: true }, component: BasisCustomerManagementListComponent },
  { path: 'customer-management/:id', data: { title: '客户管理-查看', reuse: true }, component: BasisCustomerManagementViewComponent },
  { path: 'goods', data: { title: '货品基本信息' }, component: BasisGoodsListComponent },
  { path: 'hospital', data: { title: '医院维护' }, component: BasisHospitalListComponent },
  { path: 'hospital/:id', data: { title: '医院维护-查看', reuse: true }, component: BasisHospitalViewComponent },
  { path: 'province', data: { title: '省' }, component: BasisRegionProvinceComponent },
  { path: 'city', data: { title: '市' }, component: BasisRegionCityComponent },
  { path: 'district', data: { title: '县/区' }, component: BasisRegionDistrictComponent },
  { path: 'drug-store', data: { title: '药店维护' }, component: BasisDrugStoreListComponent },
  { path: 'drug-store/:id', data: { title: '药店维护-查看', reuse: true }, component: BasisDrugStoreViewComponent },
  { path: 'goods-dept', data: { title: '部门信息' }, component: BasisDeptGoodsListComponent },
  { path: 'dept-goods', data: { title: '货品信息' }, component: BasisGoodsInfoListComponent },
  { path: 'alias-type', data: { title: '别名分类' }, component: BasisAliasTypeComponent },
  { path: 'alias-list', data: { title: '别名记录' }, component: BasisAliasListComponent },
  { path: 'courier-company', data: { title: '快递物流公司' }, component: BasisCourierCompanyComponent },
  { path: 'attach-file', data: { title: '电子档案' }, component: BasisAttachFileComponent },
  { path: 'category', data: { title: '品类基本信息' }, component: BasisCategoryListComponent },
  { path: 'terminal-quantity', data: { title: '终端上量配置' }, component: BasisTerminalQuantityListComponent },
  { path: 'promoter-management', data: { title: '推广人管理' }, component: BasisPromoterManagementListComponent },
  { path: 'promoter-management/:id', data: { title: '推广人管理-查看', reuse: true }, component: BasisPromoterManagementViewComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BasisRoutingModule { }
