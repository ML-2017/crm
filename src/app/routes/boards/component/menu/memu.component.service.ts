import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface menuItem {
  /**菜单名称 */
  title: string;
  /*菜单路径 */
  link: string;
  /**描述 */
  remark?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  //菜单列表
  public menuList: menuItem[] = [
    { title: '中心驾驶舱', link: '/boards/kernel' },
  ];

  constructor(private router: Router) {}

  getMenuList() {
    return this.menuList;
  }

  addMenu(value: menuItem) {
    const { link } = value;
    this.menuList.push(value);
    // this.router.navigateByUrl(link);
  }
  reloadMenu(value: menuItem) {
    const { link } = value;
    this.menuList[this.menuList.length - 1] = value;
    // this.router.navigateByUrl(link);
  }
}
