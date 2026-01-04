import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OtherMerviceMsgServiceComponent } from './mervice-msg/service/service.component';
import { OtherAttachListComponent } from './attach/list/list.component';
import { OtherArticleListComponent } from './article/list/list.component';

const routes: Routes = [

  { path: 'service-msg', data: { title: '服务器信息'}, component: OtherMerviceMsgServiceComponent, },
  { path: 'attach', data: { title: '附件列表'}, component: OtherAttachListComponent },
  { path: 'article', data: { title: '文章'}, component: OtherArticleListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OtherRoutingModule { }
