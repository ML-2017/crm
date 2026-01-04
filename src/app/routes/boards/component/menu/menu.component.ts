import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { _HttpClient } from '@delon/theme';
import { CacheService } from '@delon/cache';

@Component({
  selector: 'app-boards-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.less'],
})
export class BoardsMenuComponent implements OnInit {
  @Input() title: string = '';

  @Input() showBack: boolean = false;

  open: boolean = false;

  //当前路由地址
  currentUrl: string;
  //首页地址
  homeUrl: string;

  //判断当前为首页
  isHomeUrl: boolean = false;

  menuList: any[] = [];

  constructor(private router: Router, private _cacheService: CacheService) {
    this.currentUrl = this.router.url.split('?')[0];
    //驾驶舱菜单列表
    this.menuList = this._cacheService.getNone('boardList');

    if (this.menuList && this.menuList.length){
      //获取驾驶舱首页url
      this.homeUrl = this.menuList[0].link;
      //判断当前页为首页
      this.isHomeUrl = this.currentUrl.indexOf(this.homeUrl) == 0;
    }
  }

  ngOnInit() {
    console.log(this.currentUrl.indexOf(this.homeUrl));
  }

  tiggerMenu(): void {
    this.open = !this.open;
  }

  /**
   * @description: 页面回退
   */
  gotoBack(): void {
    history.back();
  }

  /**
   * @description: 返回首页
   */
  gotoHome(): void {
    const { link, params } = this.menuList[0];
    let url: string = '';
    if (params) {
      const paramsStr = Object.keys(params)
        .map(key => `${key}=${params[key]}`)
        .join('&');
      url = paramsStr ? `${link}?${paramsStr}` : link;
    } else {
      url = link;
    }

    // 判断用户权限，管理员返回主页，其他返回部门主页
    this.router.navigateByUrl(url);
  }
}
