import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserListComponent } from './user/list/list.component';
import { RoleListComponent } from './role/list/list.component';
import { PermissionCategoriesListComponent } from './permission-categories/list/list.component';
import { PermissionListComponent } from './permission/list/list.component';
import { MenuListComponent } from './menu/list/list.component';
import { OrganizationListComponent } from './organization/list/list.component';
import { GroupCompanyListComponent } from './group-company/list/list.component';
import { AuthsMiniMenuListComponent } from './mini-menu/list/list.component';
import { BusinessGroupListComponent } from './business-group/list/list.component';

const routes: Routes = [
  { path: 'user', data: { title: '用户管理' }, component: UserListComponent },
  { path: 'role', data: { title: '角色管理' }, component: RoleListComponent },
  {
    path: 'organization',
    data: { title: '组织架构' },
    component: OrganizationListComponent,
  },
  {
    path: 'permission-categories',
    data: { title: '权限分类' },
    component: PermissionCategoriesListComponent,
  },
  {
    path: 'permission',
    data: { title: '权限列表' },
    component: PermissionListComponent,
  },
  { path: 'menu', data: { title: '菜单管理' }, component: MenuListComponent },
  {
    path: 'mini-menu',
    data: { title: '小程序菜单' },
    component: AuthsMiniMenuListComponent,
  },
  {
    path: 'group-company',
    data: { title: '集团公司' },
    component: GroupCompanyListComponent,
  },
  {
    path: 'business-group',
    data: { title: '事业群架构' },
    component: BusinessGroupListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthsRoutingModule { }
