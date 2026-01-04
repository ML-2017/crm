import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { AuthsRoutingModule } from './auths-routing.module';
import { AclPipe } from "../../pipe/index";
import { OrganizationListComponent } from './organization/list/list.component';
import { PermissionListComponent } from './permission/list/list.component';
import { PermissionEditComponent } from './permission/edit/edit.component';
import { PermissionCategoriesListComponent } from './permission-categories/list/list.component';
import { PermissionCategoriesEditComponent } from './permission-categories/edit/edit.component';
import { RoleListComponent } from './role/list/list.component';
import { RoleEditComponent } from './role/edit/edit.component';
import { UserListComponent } from './user/list/list.component';
import { UserEditComponent } from './user/edit/edit.component';
import { UserBindJsDeptComponent } from './user/bind-js-dept/bind-js-dept.component';
import { UserBindOrderDeptComponent } from './user/bind-order-dept/bind-order-dept.component';
import { UserBindCompanyComponent } from './user/bind-company/bind-company.component';
import { MenuListComponent } from './menu/list/list.component';
import { MenuListEditComponent } from './menu/edit/edit.component';
import { GroupCompanyListComponent } from './group-company/list/list.component';
import { GroupCompanyEditComponent } from './group-company/edit/edit.component';
import { AuthsMiniMenuListComponent } from './mini-menu/list/list.component';
import { MiniMenuListEditComponent } from './mini-menu/edit/edit.component';
import { AuthsOrganizationEditComponent } from './organization/edit/edit.component';
import { BusinessGroupListComponent } from './business-group/list/list.component';
import { AuthsBusinessGroupEditComponent } from './business-group/edit/edit.component';
const COMPONENTS = [
  OrganizationListComponent,
  PermissionListComponent,
  PermissionCategoriesListComponent,
  RoleListComponent,
  UserListComponent,
  MenuListComponent,
  GroupCompanyListComponent,
  AuthsMiniMenuListComponent,
  BusinessGroupListComponent
];
const COMPONENTS_NOROUNT = [
  PermissionEditComponent,
  PermissionCategoriesEditComponent,
  RoleEditComponent,
  UserEditComponent,
  UserBindJsDeptComponent,
  UserBindOrderDeptComponent,
  UserBindCompanyComponent,
  MenuListEditComponent,
  GroupCompanyEditComponent,
  MiniMenuListEditComponent,
  AuthsOrganizationEditComponent,
  AuthsBusinessGroupEditComponent];
const PIPE = [
  AclPipe,
];

@NgModule({
  imports: [
    SharedModule,
    AuthsRoutingModule,
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT,
    ...PIPE,
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class AuthsModule { }
