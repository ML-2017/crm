import {
  ViewChild,
  Injector,
  ComponentRef,
  ViewContainerRef,
  ComponentFactoryResolver,
  OnDestroy,
  Output,
  EventEmitter,
} from '@angular/core';
import {
  STPage,
  STData,
  STReq,
  STRes,
  STRequestOptions,
  STComponent,
  STChange,
  PageHeaderConfig,
  ReuseTabService,
  STError,
  STColumn,
} from '@delon/abc';
import { pickBy, isNull, cloneDeep, merge, isEmpty } from 'lodash';
import { Router, ActivatedRoute } from '@angular/router';
import {
  ScrollService,
  ModalHelper,
  ModalHelperOptions,
  DrawerHelper,
  SettingsService,
} from '@delon/theme';
import { CacheService } from '@delon/cache';
import { ErrorService } from '../service/error.service';
import { DataSendService } from '../service/data-send.service';
import { Subscription } from 'rxjs';
import { SFSchema, SFUISchema } from '@delon/form';
import { deepGet } from '@delon/util';
import { isImg } from '../utils/utils-function';
// interface
import { OperateAuth } from '../interface/operate-auth.interface';
import { InputSearch } from '../interface/component/input-search.interface';
import { AdvancedSearchComponent } from '../shared/components/advanced-search/advanced-search.component';

/**
 * 业务组件基础类
 */
export class TableBasis implements OnDestroy {
  /** 错误信息处理模型 */
  protected errorService: ErrorService;
  /** page header 是否显示 */
  isPageHeaderShow: boolean = false;
  /** isLoading */
  isLoading: boolean = true;
  /** scroll position */
  scollPostion: number = 0;
  /** ReuseTabService */
  rts: ReuseTabService;
  /** CacheService */
  cacheService: CacheService;
  /** ScrollService */
  scroll: ScrollService;
  /** DataSendService */
  dataSend: DataSendService;
  /** viewContainerInstance */
  viewContainerInstance: ComponentRef<any>;
  /** 是否显示卡片组件边框 */
  isCardBordered: boolean;
  /** 模态框 */
  modal: ModalHelper;
  /** Unsub DataSend */
  $unsubDataSend: Subscription[] = [];
  /** 抽屉 */
  drawerService: DrawerHelper;
  /** activatedRoute */
  activatedRoute: ActivatedRoute;
  /** 请求参数 */
  params: any = {};
  /** 列表接收的查询参数 */
  listQueryParams: any = {};
  /** 导出参数 */
  exportParams: any = {};
  /** 高级查询参数 */
  advancedQueryParams: any = {};
  /** 路由 */
  router: Router;
  /** 设置服务类 */
  settingsService: SettingsService;
  /** 是否隐藏顶部主表工具栏 */
  isHideTopTool: boolean = true;
  /** 根据路径获取安全值 */
  deepGet: Function = deepGet;
  /** 判断是否图片格式 */
  isImg: Function = isImg;
  /** 存储当前hash值 */
  hashPath: { newPath: string; oldPath: string } = {
    newPath: null,
    oldPath: null,
  };
  /** URL解析 */
  qs: any = require('qs');
  /** 高级搜索记忆键 */
  searchRecallKey: string;
  /** 是否有删除权限 */
  auth: OperateAuth = {
    delete: false,
    verify: false,
    cancel_verify: false,
    set_drug_flow: false,
    set_sale_record: false,
    set_agreement: false,
    sbatch: false,
    invoice: false,
    hx: false,
    rk: false,
    relation: false,
    return: false,
    mark: false,
    cancel_outbound: false,
  };
  STConfig: any;
  reqprocess: (requestOptions: STRequestOptions) => STRequestOptions;
  resprocess: (data: STData[], rawData?: any) => STData[];

  /** FactoryResolver */
  protected factoryResolver: ComponentFactoryResolver;

  @Output() onUpdateChange = new EventEmitter();

  /** 行数据 */
  selectedRows: STData[] = [];

  /** page header 配置 */
  phConfig: PageHeaderConfig = {
    autoBreadcrumb: false, // 自动生成导航，以当前路由从主菜单中定位
    recursiveBreadcrumb: false, // 自动向上递归查找
    autoTitle: false, // 自动生成标题，以当前路由从主菜单中定位
    syncTitle: false, //  是否自动将标准信息同步至 `TitleService`、`ReuseService` 下
    fixed: false, // 是否固定模式
    fixedOffsetTop: 114, // 固定偏移值
  };

  /** 模糊搜索配置 */
  ISConfig: InputSearch = {
    placeholder: '请输入关键字搜索',
    auto: true,
    buttonText: '高级搜索',
    debounce: 300,
    searchField: 'keyword',
  };

  @ViewChild('st', { static: true }) st: STComponent;
  @ViewChild('viewContainer', { read: ViewContainerRef, static: true })
  viewContainer: ViewContainerRef;

  constructor(private baseInjector: Injector) {
    this.errorService = this.baseInjector.get(ErrorService);
    this.factoryResolver = this.baseInjector.get(ComponentFactoryResolver);
    this.rts = this.baseInjector.get(ReuseTabService);
    this.scroll = this.baseInjector.get(ScrollService);
    this.cacheService = this.baseInjector.get(CacheService);
    this.modal = this.baseInjector.get(ModalHelper);
    this.dataSend = this.baseInjector.get(DataSendService);
    this.drawerService = this.baseInjector.get(DrawerHelper);
    this.router = this.baseInjector.get(Router);
    this.activatedRoute = this.baseInjector.get(ActivatedRoute);
    this.settingsService = this.baseInjector.get(SettingsService);
    this.hashPath.newPath = location.hash;
    // 切换角色时接收通知
    this.$unsubDataSend.push(
      this.dataSend.getData$.subscribe(() => {
        // 关闭所有标签
        this.rts.clear();
        this.rts.replace('/');
      }),
    );
    /**
     * 请求前数据处理
     * @param {STRequestOptions} requestOptions
     * @returns {STRequestOptions}
     */
    this.reqprocess = (requestOptions: STRequestOptions): STRequestOptions => {
      if (this.st) this.st.noResult = '数据加载中...';
      this.exportParams = requestOptions.params = merge(
        {},
        this.params,
        this.listQueryParams,
        requestOptions.params,
      );
      return this.reqprocessCallback(requestOptions);
    };

    /**
     * 响应数据预处理
     * @param {STData} 表格数据
     * @param {any} 原始数据
     * @returns {STData}
     */
    this.resprocess = (data: STData[], oldData?: any): STData[] => {
      if (this.st) this.st.noResult = this.STConfig.noResult;
      this.st['_oldData'] = oldData;
      return this.resprocessCallback(data, oldData);
    };

    /** 表格配置 */
    this.STConfig = {
      // 表格大小 small,middle,default
      size: 'small',
      // 表格行的类名 (record: STData, index: number) => string
      rowClassName: (record: STData, index) => {
        return index % 2 === 0 ? '' : 'even';
      },
      /** 指定 `width` 模式 */
      widthMode: {
        type: 'strict',
        strictBehavior: 'wrap',
      },
      // 是否显示边框
      bordered: true,
      // 分页器配置
      page: <STPage>{
        front: false,
        toTop: false,
        show: true,
        showSize: true,
        showQuickJumper: true,
        pageSizes: [5, 10, 15, 30, 35, 40, 45, 50, 100, 150, 200],
      },
      pi: 1,
      ps: 10,
      // 请求体配置
      req: <STReq>{
        params: this.getParams(),
        process: this.reqprocess,
      },
      // 返回体配置
      res: <STRes>{
        // 重命名返回参数 total、list，支持 a.b.c 的嵌套写法
        reName: {
          list: 'data',
          total: 'count',
        },
        process: this.resprocess,
      },
      // 无数据时显示内容
      noResult: '暂无内容',
      // 加载
      loading: null,
      // 延迟显示加载效果的时间（防止闪烁）
      loadingDelay: 0,
      // 横向或纵向支持滚动，也可用于指定滚动区域的宽高度：{ x: "300px", y: "300px" }
      scroll: { x: 'max-content' },
      // 是否多排序，当 sort 多个相同值时自动合并，建议后端支持时使用
      multiSort: false,
      // 行单击多少时长之类为双击（单位：毫秒）
      rowClickTime: 200,
      // 表格标题
      header: '',
      // 表格底部
      footer: '',
      error: (err: STError) => {
        console.error(err.error);
      },
    };
  }

  /**
   * 请求数据预处理函数钩子
   * @param {STRequestOptions} data
   * @returns {STRequestOptions}
   */
  reqprocessCallback(requestOptions: STRequestOptions): STRequestOptions {
    return requestOptions;
  }

  /**
   * 响应数据预处理函数钩子
   * @param {STData[]} data
   * @returns {STData[]}
   */
  resprocessCallback(data: STData[], oldData?: any): STData[] {
    return data;
  }

  /** 获取当前用户绑定的公司 */
  get userBindSysCompany(): any {
    if (
      this.settingsService &&
      this.settingsService.user &&
      this.settingsService.user.bind_sys_company > 0
    ) {
      return this.settingsService.user.bind_sys_company;
    }
    return [{ id: 1 }];
  }

  /** 当组件销毁时的回调 */
  ngOnDestroy(): void {
    this.$unsubDataSend.forEach(unsub => {
      unsub.unsubscribe();
    });
  }

  /**
   * 动态创建组件
   * @param {any} component 需要创建的组件
   * @param {any} data 创建组件需要的数据
   * @param {ViewContainerRef} viewContainer 组件容器
   * @param {any} params 额外参数
   */
  createComponent(
    component: any,
    data: any,
    viewContainer: ViewContainerRef,
  ): void {
    this.viewContainer.clear();
    this.viewContainerInstance = this.viewContainer.createComponent(
      this.factoryResolver.resolveComponentFactory(component),
    );
    this.viewContainerInstance.instance['record'] = cloneDeep(data); // 拷贝传入一个副本，避免原始数据被修改
    this.viewContainerInstance.instance['params'] = this.getParams();
    this.viewContainerInstance.instance['parent_st'] = this.st;
    this.viewContainerInstance.instance[
      'scollPostion'
    ] = this.getScollPostion();
    this.viewContainerInstance.instance.viewContainer = viewContainer;
    this.scroll.scrollToTop(0);
  }

  /**
   * 创建模态框
   * @param {any} comp
   * @param {any} params
   * @param {ModalHelperOptions} options
   */
  createModal(
    type: string,
    comp: any,
    params?: any,
    options?: ModalHelperOptions,
  ): void {
    this.modal[type](
      comp,
      params ? params : { i: { id: 0 } },
      options ? options : { size: 'md' },
    ).subscribe(() => this.st.reload());
  }

  /**
   * 清除viewContainer
   */
  clearView(): void {
    this.viewContainerInstance = null;
    this.viewContainer.clear();
    this.scroll.scrollToElement(document.body, this.scollPostion);
  }

  getScollPostion(): number {
    let t;
    if (document.documentElement && document.documentElement.scrollTop) {
      t = document.documentElement.scrollTop;
    } else if (document.body) {
      t = document.body.scrollTop;
    }
    return t;
  }

  /**
   * checkbox变化时回调，参数为当前所选清单
   * @param {Object} list
   */
  checkboxChange(list: STChange): void {
    if (list.type === 'checkbox') {
      this.selectedRows = list.checkbox;
      this.authControl(list);
    }
  }

  /**
   * 主列表权限控制
   * @param {} checkboxList
   */
  authControl(list: STChange): void {
    // 遍历列表, 设置操作权限
    if (!isEmpty(list)) {
      this.auth.delete =
        list.checkbox.every(v => deepGet(v, '_auth.delete')) &&
        list.checkbox.length > 0;
      this.auth.verify =
        list.checkbox.every(v => deepGet(v, '_auth.verify')) &&
        list.checkbox.length > 0;
      this.auth.cancel_verify =
        list.checkbox.every(v => deepGet(v, '_auth.cancel_verify')) &&
        list.checkbox.length > 0;
      this.auth.set_drug_flow =
        list.checkbox.every(v => deepGet(v, '_auth.set_drug_flow')) &&
        list.checkbox.length > 0;
      this.auth.set_sale_record =
        list.checkbox.every(v => deepGet(v, '_auth.set_sale_record')) &&
        list.checkbox.length > 0;
      this.auth.set_agreement =
        list.checkbox.every(v => deepGet(v, '_auth.set_agreement')) &&
        list.checkbox.length > 0;
      this.auth.return =
        list.checkbox.every(v => deepGet(v, '_auth.return')) &&
        list.checkbox.length > 0;
      this.auth.sbatch =
        list.checkbox.every(
          v =>
            deepGet(v, '_auth.sbatch') &&
            deepGet(v, 'sale_request.flow_status') === 43,
        ) && list.checkbox.length > 0;
      this.auth.invoice =
        list.checkbox.every(
          v =>
            deepGet(v, '_auth.invoice') &&
            deepGet(v, 'sale_request.flow_status') === 43,
        ) && list.checkbox.length > 0;
      this.auth.hx =
        list.checkbox.every(
          v =>
            deepGet(v, '_auth.hx') &&
            deepGet(v, 'sale_request.flow_status') === 43,
        ) && list.checkbox.length > 0;
      this.auth.rk =
        list.checkbox.every(v => deepGet(v, '_auth.rk')) &&
        list.checkbox.length > 0;
      this.auth.relation =
        list.checkbox.every(v => deepGet(v, '_auth.relation')) &&
        list.checkbox.length > 0;
      this.auth.mark =
        list.checkbox.every(v => deepGet(v, '_auth.mark')) &&
        list.checkbox.length > 0;
      this.auth.cancel_outbound =
        list.checkbox.every(v => deepGet(v, '_auth.cancel_outbound')) &&
        list.checkbox.length > 0;
    }
  }

  /**
   * 获取参数
   */
  getParams(): object {
    return pickBy(
      merge({}, this.params, this.listQueryParams, this.advancedQueryParams),
      v => !isNull(v) && v !== '',
    );
  }

  /**
   * 搜索
   * @param {Object} item
   */
  searchFrom(item): void {
    this.params = merge({}, this.params, item);
    this.st.reset(this.params);
  }

  /**
   * 返回选中行id
   * @returns {number[]}
   */
  getRowCheckIds(): number[] {
    const ids: number[] = this.selectedRows.map(item => item.id);
    return ids;
  }

  /**
   * 返回选中行指定字段值
   * @param {string}  field
   * @returns {string[] | number[]}
   */
  getRowCheckFieldValue(field) {
    const values: string[] | number[] = this.selectedRows.map(
      item => item[field],
    );
    return values;
  }

  /**
   * 重置搜索
   */
  searchReset(): void {
    this.params = {};
    this.st.reset(this.getParams());
  }

  /** 重新加载table数据 */
  reload() {
    this.st.clearCheck().clearRadio();
    this.st.reload(this.getParams());
    this.onUpdateChange.emit();
  }

  /** 异常时回调 */
  error($event): void { }

  /**
   * 模糊搜索
   * @param {value: string, type: 'refurbish'|'search'|'clear'|'clearAdvanced', searchField?: this.searchField} item
   */
  inputSearch(item: {
    value: string;
    type: 'refurbish' | 'search' | 'clear' | 'clearAdvanced';
    searchField?: string;
  }): void {
    if (item.type === 'search' || item.type === 'clear') {
      this.params = pickBy(
        merge({}, this.params, this.listQueryParams, {
          [item.searchField]: item.value,
        }),
        v => !isNull(v) && v !== '',
      );
      this.st
        .clearCheck()
        .clearRadio()
        .load(1, this.getParams());
    } else if (item.type === 'refurbish') {
      this.st.clearStatus();
      this.params = pickBy(
        merge(this.params, this.listQueryParams, {
          [item.searchField]: item.value,
        }),
        v => !isNull(v) && v !== '',
      );
      this.reload();
    } else if (item.type === 'clearAdvanced') {
      this.cacheService.remove(this.searchRecallKey);
      this.advancedQueryParams = {};
      this.reload();
    }
  }

  /** 高级搜索 */
  advancedSearch(
    schema: SFSchema,
    searchRecallKey?: string,
    comp?: any,
    ui?: SFUISchema,
    callback?: Function,
  ): void {
    this.createAdvancedSearch(schema, searchRecallKey, comp, ui, callback);
  }

  /**
   * 高级搜索默认值
   * 说明: 请在子类搜索配置[searchSchema]项, 设置default值
   * @param {SFSchema} schema 搜索配置项
   * @returns {void}
   */
  defaultSearch(schema: SFSchema): void {
    const keys: string[] = Object.keys(schema.properties);
    let arr: string[] = [];
    let obj: any = {};

    keys.forEach(key => {
      if (schema.properties[key].default != undefined) {
        arr.push(key);
        obj[key] = schema.properties[key].default;
      }
    });
    this.ISConfig.buttonText = `
        ${this.ISConfig.buttonText.replace(/\(([^)]*)\)/, '')}
        ${arr.length > 0 ? '(' + arr.length + ')' : ''}
      `;
    this.st.reset(merge({}, this.listQueryParams, obj));
  }

  /**
   * 高级搜索同searchRecallKey 需要同数据查询
   * @param {string} searchRecallKey 搜索key
   * @param {SFSchema} schema 搜索配置项
   * @returns {void}
   */
  searchRecallKeyReset(searchRecallKey: string, schema: SFSchema): void {
    if (this.searchRecallKey === searchRecallKey) {
      // 从缓存回填上一次搜索数据
      const getRecallData = this.cacheService.getNone(searchRecallKey);
      if (getRecallData) {
        const schemaKeys = Object.keys(schema.properties);
        let obj = {};

        schemaKeys.forEach(key => {
          if (getRecallData[key] !== undefined) {
            obj[key] = getRecallData[key];
          }
        });

        if (Object.keys(obj).length > 0) {
          this.ISConfig.buttonText = `
          ${this.ISConfig.buttonText.replace(/\(([^)]*)\)/, '')}
          (${Object.keys(obj).length})
        `;
          this.st.reset(merge({}, this.listQueryParams, obj));
        }
      }

    }
  }

  /**
   * 创建高级查询表单
   * @param {SFSchema} schema 搜索表单配置项
   * @param {string} searchRecallKey 用来储存搜索历史结果key
   * @param {any} comp 需要创建的组件
   * @param {SFUISchema} ui 搜索表单UI配置项
   * @param {Function} callback 点击查询后的回调
   */
  createAdvancedSearch(
    schema: SFSchema,
    searchRecallKey?: string,
    comp?: any,
    ui?: SFUISchema,
    callback?: Function,
  ): void {
    this.searchRecallKey = searchRecallKey;
    this.drawerService
      .create(
        this.ISConfig.buttonText,
        comp ? comp : AdvancedSearchComponent,
        {
          searchRecallKey: searchRecallKey,
          schema: schema,
          ui: ui,
        },
        {
          size: 800,
        },
      )
      .subscribe(params => {
        // 高级查询按钮文本替换(添加查询结果显示)
        let num = Object.keys(params).length;
        this.ISConfig.buttonText = `
              ${this.ISConfig.buttonText.replace(/\(([^)]*)\)/, '')}
              ${num > 0 ? '(' + num + ')' : ''}
            `;
        if (typeof callback === 'function') {
          callback.call(this, params);
        } else {
          this.advancedQueryParams = params;
        }
        this.st.reset && this.st.reset(merge({}, this.listQueryParams, params));
      });
  }

  /** 表头筛选提交 */
  filterConfirm(value: object): void {
    this.params = merge({}, this.params, value);
    this.reload();
  }

  /** 表头筛选重置 */
  filterReset(value: string[]): void {
    value.forEach(key => {
      if (key in this.params) {
        delete this.params[key];
      }
    });
    this.reload();
  }

  /**
   * 计算固定列宽度
   * @param {STColumn[]} columns
   */
  countFiexdW(columns: STColumn[]): void {
    let lw: number = 0,
      rw: number = 0;
    const fiexdCols = columns.filter(v => v.fixed && v.width);
    fiexdCols
      .filter(v => v.fixed === 'left')
      .map((item, key) => {
        if (key === 0) {
          item.fixedSum = 0;
        } else {
          item.fixedSum = `${lw}px`;
        }
        lw += parseInt(String(item.width).replace(/[^0-9]/gi, ''));
      });
    // 右
    fiexdCols
      .filter(v => v.fixed === 'right')
      .reverse()
      .map((item, key) => {
        if (key === 0) {
          item.fixedSum = 0;
        } else {
          item.fixedSum = `${rw}px`;
        }
        rw += parseInt(String(item.width).replace(/[^0-9]/gi, ''));
      });
  }

  /** 当目前路由在复用过程中时触发 */
  _onReuseInit() {
    location.hash = !isEmpty(this.listQueryParams)
      ? `${this.hashPath.newPath.split('?')[0]}?${this.qs.stringify(
        this.listQueryParams,
      )}`
      : this.hashPath.newPath;

    if (
      this.st &&
      !isEmpty(this.listQueryParams) &&
      this.hashPath.oldPath != location.hash
    ) {
      this.st.reload();
      this.hashPath.oldPath = cloneDeep(location.hash);
    }
  }

  /** 当目前路由允许复用且进入新路由时触发 */
  _onReuseDestroy() { }
}
