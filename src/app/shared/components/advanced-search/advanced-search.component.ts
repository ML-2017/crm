import { Component, OnInit, ViewChild, Input, Injector } from '@angular/core';
import { NzDrawerRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { pickBy, isNull, isEmpty } from 'lodash';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';

@Component({
  selector: 'advanced-search',
  templateUrl: './advanced-search.component.html',
})
export class AdvancedSearchComponent implements OnInit {
  /** 搜索记忆键 */
  @Input() searchRecallKey: string;
  /** 表单配置项 */
  @Input() schema: SFSchema = {};
  /** ui */
  @Input() ui: SFUISchema;
  /** 面板服务类 */
  public _drawer: NzDrawerRef;
  /** 缓存服务类 */
  protected _cacheService: CacheService;

  /** 获取实例 */
  @ViewChild('sf', { static: true }) sf: SFComponent;

  default_ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 12 },
    },
  };

  constructor(
    private baseInjector: Injector,
    private drawerRef?: NzDrawerRef) {
    this._cacheService = this.baseInjector.get(CacheService);
    this._drawer = this.drawerRef;
  }

  ngOnInit(): void {
    this.setUI();
    // 从缓存回填上一次搜索数据 过滤掉schema.properties中不存在的key
    const getRecallData = this._cacheService.getNone(this.searchRecallKey);
    if (getRecallData) {
      const schemaKeys = Object.keys(this.schema.properties);
      let obj = {};

      schemaKeys.forEach(key => {
        if (getRecallData[key] !== undefined) {
          obj[key] = getRecallData[key];
        }
      });
      this.sf.formData = obj;
    }

    //------------->解决时间年度new Date(YYYY) = 1970 bug
    if (this.schema && this.schema.properties && !isEmpty(this.sf.formData)) {
      for (const key in this.schema.properties) {
        if (Object.prototype.hasOwnProperty.call(this.schema.properties, key)) {
          const element = this.schema.properties[key];
          const ui = element.ui;
          if (ui && typeof ui != 'string' && ui.widget == 'date' && ui.format == 'YYYY' && this.sf.formData.hasOwnProperty(key)) {
            const year = this.sf.formData[key] || new Date().getFullYear();
            //formData默认为年度的第一天
            this.sf.formData[key] = new Date(year, 0, 1);
          }
        }
      }
    }
    //-------------<解决时间年度new Date(YYYY) = 1970 bug

    // 关闭面板时的回调
    this._drawer.afterClose.subscribe(() => {
      // 移除缓存
      this._cacheService.remove(this.searchRecallKey);
      // 记录当前填写记录
      this._cacheService.set(this.searchRecallKey, pickBy(this.sf.value, (v => !isNull(v) && v !== '')), { type: 'm' });
    });
  }

  /** 设置UI */
  setUI(): void {
    this.ui = Object.assign({}, this.ui, this.default_ui);
  }

  /**
   * 搜索
   * @param {any} value
   */
  serach(value: any) {
    this._drawer.close(pickBy(value, (v => !isNull(v) && v !== '')));
  }

  /** 重置搜索表单 */
  reset() {
    this.sf.formData = null;
    this.sf.reset();
    this._cacheService.remove(this.searchRecallKey);
  }
}
