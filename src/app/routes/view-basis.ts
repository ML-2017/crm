import { OnDestroy, Injector, ViewChild } from '@angular/core';
import { Location } from '@angular/common';
import { TableBasis } from './table-basis';
import { STComponent } from '@delon/abc';
import { isEmpty, assign } from 'lodash';
import { format } from 'date-fns';
import { formateObjToParams } from '../utils/utils-function';

export abstract class ViewBasis extends TableBasis implements OnDestroy {
  /** 父级ST表格 */
  parent_st: STComponent;
  /** 路由查询参数 */
  routeQureyParams: any = {};
  /** Location */
  location: Location;
  /** 对象转换为URL参数 */
  formateObjToParams: Function;
  /** 日期格式化函数 */
  format: Function = format;

  @ViewChild('st', { static: false }) st: STComponent; // 静态
  @ViewChild('st', { static: true }) stc: STComponent; // 动态

  constructor(private injector: Injector) {
    super(injector);
    this.location = this.injector.get(Location);
    this.formateObjToParams = formateObjToParams;
    // 接收路由查询参数
    this.$unsubDataSend.push(
      this.activatedRoute.queryParams.subscribe(param => {
        this.routeQureyParams = assign({}, param);
      }),
    );
  }
  /**
   * 初始化整个页面所需数据
   * @param {number} id 当前页面请求ID
   * @param {Function} callback 回调函数
   */
  abstract initHttpRequest(id?: number, callback?: Function): Promise<any>;
  /**  上一页 */
  abstract prev(): void;
  /** 下一页 */
  abstract next(): void;
  /** 刷新 */
  abstract refresh(): void;

  /**
   * 是否空
   * @param {any} value
   */
  isEmpty(value: any): boolean {
    return isEmpty(value);
  }

  /**
   * 更新URL参数
   * @param {string} routePath 路由路径
   */
  updatedUrlParams(routePath): void {
    this.location.replaceState(
      routePath,
      !isEmpty(this.routeQureyParams)
        ? `?${this.formateObjToParams(this.routeQureyParams)}`
        : '',
    );
  }

  ngOnDestroy(): void {
    this.$unsubDataSend.forEach(unsub => {
      unsub.unsubscribe();
    });
  }
}
