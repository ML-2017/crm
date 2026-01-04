import {
  Component,
  OnInit,
  AfterViewInit,
  OnChanges,
  OnDestroy,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
  Output,
  EventEmitter,
} from '@angular/core';
import {
  NzTreeNodeOptions,
  NzTabComponent,
  NzModalRef,
  NzFormatEmitEvent,
} from 'ng-zorro-antd';
import { uniqBy, join, remove, assign, pickBy, isNull, sumBy } from 'lodash';
import {
  FSColumn,
  TableConfig,
  treeConfig,
  ColIcon,
} from '../../../../interface/component/select-table.interface';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { fromEvent } from 'rxjs';
import {
  map,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  filter,
} from 'rxjs/operators';
import { ResponseListData } from '../../../../interface/basis.interface';
import { deepGet } from '../../../../utils/utils-function';

@Component({
  selector: 'fs-select-table-content',
  templateUrl: './content.html',
  styleUrls: ['./content.less'],
  host: {
    '[class.select-table-content]': 'true',
  },
})
export class ContentComponent
  implements OnChanges, OnInit, AfterViewInit, OnDestroy {
  /** 行类名 */
  rowClassName: (item: any, i: number) => string;
  /** 数据预处理 */
  resProcess: (item: any[]) => any[];
  /** 当无内容时新增按钮调用函数 */
  noResultAddFunCallback: (comp) => void;
  /** 点击按查询按钮时回调函数 */
  confirmQueryFruit: (item: any) => void;
  /** 点击确认按钮|双击行确认后回调 */
  beforeConfirm: (item: any | any[], instance: this) => boolean;
  /** 是否显示按查询结果按钮 */
  isShowQueryBtn: boolean = false;
  /** 列图标配置 */
  icon: ColIcon;
  /** 表格滚动 */
  scroll: { x?: string; y?: string };
  /** 树形数据 */
  treeData: NzTreeNodeOptions;
  /** table 列 */
  tableColumn: FSColumn[];
  /** table 数据 */
  tableData: any[];
  /** 树形配置 */
  treeConfig: treeConfig;
  /** table 配置 */
  tableConfig: TableConfig;
  /** table url */
  url: string;
  /** 总页数 */
  total: number = 5000;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 10;
  /** 自定义左侧树筛选参数 */
  treeParam: string;
  /** 自定义搜索参数 */
  searchParam: string;
  /** search schema */
  searchSchema: SFSchema;
  /** search ui */
  searchUi: SFUISchema;
  /** show serach */
  isShowSearch: boolean;
  /** 是否显示加载 */
  isLoading: boolean;
  /** 设置左栏样式 */
  leftStyle: { [key: string]: string };
  params: { [key: string]: unknown } = {};
  /** 设置右栏样式 */
  rightStyle: { [key: string]: string };
  /** 当前已选项 */
  currentSelected: any[];
  /** 多选时标签显示数据路径 */
  checkboxTagPath: string;
  /** 全选 */
  _allChecked: boolean = false;
  /** checkbox indeterminate 状态 */
  _indeterminate: boolean = false;
  filterID: string;
  /** 存储已选项 */
  checkedArr: any[] = [];
  deepGet: (
    obj: any,
    path: string | string[] | null | undefined,
  ) => any = deepGet;
  /** 表体宽高 */
  tbodyWidth: string = null;
  /** 是否流向状态*/
  isChecked: boolean = false;
  /** 是否流向中取数据 */
  isShowFlow: boolean = false;
  /** 业务员id数据 */
  customer_id: any = '';
  /** 商品id数据 */
  goods_id: any = '';
  isLoadingOne = false;
  /** 物流标签下地区是否相同 */
  logisticsTagsFlag: any = true;
  /** 电商订单下地区是否相同 */
  commerceTagsFlag: any = true;
  /**结算台账下推广人是否相同 */
  saleRecordFlag: any = true;
  xxx: any = [
    { sendto_area_path: [1, 2, 3] },
    { sendto_area_path: [1, 4, 3] },
    { sendto_area_path: [1, 8, 3] },
  ]

  /**关键字 */
  // keyword = '';
  /** change */
  @Output() readonly change: EventEmitter<string> = new EventEmitter();

  @ViewChild('table', { static: true }) table: NzTabComponent;
  @ViewChild('input', { static: false }) input: ElementRef;

  constructor(
    private _http: _HttpClient,
    private _cdr: ChangeDetectorRef,
    private _mr: NzModalRef,
  ) { }

  ngOnChanges(): void { }

  ngOnInit(): void {
    this.checkedArr = this.currentSelected ? this.currentSelected : [];
    this.params = assign({}, this.params, { pi: this.pi, ps: this.ps });
    this.customer_id = this.params.customer_id;
    this.goods_id = this.params.goods_id;
    this.leftStyle = { width: '30%' };
    this.rightStyle = { width: this.treeData ? '70%' : '100%' };
    //判断是否有默认数据搜索
    if (this.searchSchema) {
      const defaultParams = {}
      Object.keys(this.searchSchema.properties).forEach(key => {
        if (this.searchSchema.properties[key].default) {
          defaultParams[key] = this.searchSchema.properties[key].default;
        }
      });
      this.params = assign({}, this.params, defaultParams);
      this.getTableData();
    } else {
      this.getTableData();
    }
    this.fixedCoerce(this.tableColumn);
    if (this.tableColumn.some(s => s.type === 'checkbox')) {
      this.statisticalCount();
    }
    if (this.params.pageType === 'logistics-tags') this.isDifferentArea()
    if (this.params.pageType === 'salereq') this.isCommerceTagsFlag()
    if (this.params.pageType === 'settlement') this.isDifferentPromoter()

    // 监听回车事件
    fromEvent(document, 'keyup')
      .pipe(filter((m: KeyboardEvent) => m.keyCode === 13))
      .subscribe(res => {
        if (
          res.target['nodeName'] !== 'INPUT' ||
          res.target['type'] === 'radio' ||
          res.target['type'] === 'checkbox'
        ) {
          this.confirm();
        }
      });
  }

  ngAfterViewInit(): void {
    if (!this.input) return;
    // INPUT自动定焦
    setTimeout(() => {
      this.input.nativeElement.focus();
    }, 200);
    const searchInput$ = fromEvent(this.input.nativeElement, 'input');
    searchInput$
      .pipe(
        map((event: any) => event.target.value.trim()),
        debounceTime(600),
        distinctUntilChanged(),
        switchMap(v => {
          this.params = assign({}, this.params, { [this.searchParam]: v });
          return this._http.get(this.url, this.filterParams(this.params));
        }),
      )
      .subscribe((res: ResponseListData) => {
        if (typeof this.resProcess === 'function') {
          this.tableData = this.mergeAttr(this.resProcess(res.data));
        } else {
          this.tableData = this.mergeAttr(res.data);
        }
        this.total = res.count;
        if (res.count <= 0 && this.params.isShowType === 'yes') {
          this.aiSearch();
        }
      });
    setTimeout(() => {
      this.tbodyWidth =
        this.deepGet(this.table, 'tableBodyElement.nativeElement.clientWidth') +
        'px';
    }, 800);
  }

  ngOnDestroy(): void { }

  /**
   * 双击行
   * @param {any} item 行数据
   */
  trLdbclick(item: any): void {
    let isRadio = this.tableColumn.some(s => s.type === 'radio');
    if (this.checkedArr.length > 0 && !item.disabled && isRadio) {
      this.confirm();
    }
  }

  /** 设置行类名 */
  defaultRowClassName(item, i): string {
    const isdisabled = item.disabled ? 'disabled' : '';
    return i % 2 ? `${isdisabled} even` : isdisabled;
  }

  /**
   * 判断radio
   */
  isRadio(): boolean {
    return this.tableColumn.some(s => s.type === 'radio');
  }

  /**
   * 修改checkedArr
   * @param {any[]} item 要从checkedArr移除的元素
   */
  removeCheckedArr(item: any[]): void {
    remove(this.checkedArr, r => {
      return item.some(
        s => deepGet(s, this.filterID) == deepGet(r, this.filterID),
      );
    });
  }

  /**
   * 返回已选项ID集合
   * @param {string} str 字段名
   */
  getSelectedIds(str: string): string {
    return join(
      this.checkedArr.map(v => v[str]),
      ',',
    );
  }

  /** 合并对象属性 */
  mergeAttr(arrObj: any[]): any[] {
    const ids = this.checkedArr.map(m =>
      typeof this.filterID === 'number'
        ? parseInt(deepGet(m, this.filterID))
        : deepGet(m, this.filterID),
    );
    arrObj
      .map(m =>
        assign(m, {
          checked: m.checked ? m.checked : false,
          disabled: m.disabled ? m.disabled : false,
        }),
      )
      .forEach(v => {
        if (
          ids.indexOf(
            typeof this.filterID === 'number'
              ? parseInt(deepGet(v, this.filterID))
              : deepGet(v, this.filterID),
          ) !== -1
        ) {
          v.checked = true;
        }
      });
    arrObj.some(s => s.checked === true)
      ? (this._indeterminate = true)
      : (this._indeterminate = false);
    if (arrObj.every(s => s.checked === true)) {
      this._allChecked = true;
      this._indeterminate = false;
    } else {
      this._allChecked = false;
    }
    return arrObj;
  }

  /**
   * 获取数据
   * @param {[key: string]: unknown} params 请求参数
   */
  getTableData(params: { [key: string]: unknown } = {}): void {
    if (this.params && this.params.isShowType === 'yes') {
      this.isShowFlow = true;
      if (!this.isChecked) {
        delete this.params.customer_id;
        delete this.params.goods_id;
        this.params.from_drug_flow = 0;
      } else {
        this.params.customer_id = this.customer_id;
        this.params.from_drug_flow = 1;
        if (this.goods_id <= 0) {
          delete this.params.goods_id;
        } else {
          this.params.goods_id = this.goods_id;
        }
      }
    }
    this.isLoading = true;
    this._http
      .get(this.url, this.filterParams(assign(params, this.params)))
      .subscribe((res: ResponseListData) => {
        this.isLoading = false;
        if (typeof this.resProcess === 'function') {
          this.tableData = this.mergeAttr(this.resProcess(res.data));
        } else {
          this.tableData = this.mergeAttr(res.data);
        }
        this.total = res.count;
        if (res.count <= 0 && this.params.isShowType === 'yes') {
          this.aiSearch();
        }
      });
  }

  /**
   * Ai搜索
   */
  aiSearch() {
    this.isLoading = true;
    this._http.get('/alias/sys_terminal/aiSearch', { keyword: this.params.keyword }).subscribe((res: ResponseListData) => {
      this.isLoading = false;
      if (typeof this.resProcess === 'function') {
        this.tableData = this.mergeAttr(this.resProcess(res.data));
      } else {
        this.tableData = this.mergeAttr(res.data);
      }
      this.total = res.count;
    });
  }


  /**
   * 流向change
   */
  changeFlow() {
    this.getTableData();
  }
  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, v => !isNull(v) && v !== '');
  }

  /** 多选回调 */
  _checkSelection(item, value: boolean): this {
    item.checked = value;
    this._refCheck(() => {
      if (!value) {
        this.checkedArr.forEach((v, k) => {
          if (deepGet(item, this.filterID) == deepGet(v, this.filterID)) {
            this.checkedArr.splice(k, 1);
          }
        });
      }
    });
    if (this.params.pageType === 'logistics-tags') this.isDifferentArea()
    if (this.params.pageType === 'salereq') this.isCommerceTagsFlag()
    if (this.params.pageType === 'settlement') this.isDifferentPromoter()
    return this;
  }

  /** 单选回调 */
  _refRadio(checked: boolean, item): this {
    this.tableData.filter(w => !w.disabled).forEach(i => (i.checked = false));
    item.checked = checked;
    this.checkedArr[0] = item;
    return this;
  }

  /**
   * 当前页码改版时的回调函数
   * @param {number} pi 当前页码
   */
  onPageIndexChange(pi: number): void {
    this.params['pi'] = pi;
    this.getTableData();
  }

  /**
   * 页数改变时的回调函数
   * @param {number} ps 每页显示数量
   */
  onPageSizeChange(ps: number): void {
    this.params['ps'] = ps;
    this.getTableData();
  }

  /** 刷新视图 */
  private _refCheck(callback?: Function): this {
    const validData = this.tableData.filter(w => !w.disabled);
    const checkedList = validData.filter(w => w.checked === true);
    this._allChecked =
      checkedList.length > 0 && checkedList.length === validData.length;
    const allUnChecked = validData.every(value => !value.checked);
    this._indeterminate = !this._allChecked && !allUnChecked;
    this.checkedArr = uniqBy(this.checkedArr.concat(checkedList), function (e) {
      return parseInt(e.id);
    });
    this._cdr.detectChanges();
    if (typeof callback === 'function') {
      callback();
    }
    this.statisticalCount();
    return this;
  }

  /** 统计计算 */
  statisticalCount(): void {
    this.statisticalItem.forEach(item => {
      item.value = parseFloat(
        sumBy(this.checkedArr, o => parseFloat(o[item.index])),
      ).toFixed(4);
    });
  }

  /** 获取统计项 */
  get statisticalItem(): FSColumn[] {
    return this.tableColumn.filter(f => f.statistical);
  }

  /** 清除选中的 `radio` */
  clearRadio(): this {
    this.checkedArr = [];
    this.tableData
      .filter(w => w.checked)
      .forEach(item => (item.checked = false));
    return this;
  }

  /** 清除所有 `checkbox` */
  clearCheck(): this {
    this.checkedArr = [];
    return this._checkAll(false);
  }

  /**
   * 全选
   * @param {boolean} checked
   */
  _checkAll(checked?: boolean): this {
    checked = typeof checked === 'undefined' ? this._allChecked : checked;
    const currentChecked = this.tableData
      .filter(w => !w.disabled)
      .filter(w => w.checked === true);
    this.tableData.filter(w => !w.disabled).forEach(i => (i.checked = checked));
    this.removeCheckedArr(currentChecked);
    this._refCheck();
    if (this.params.pageType === 'logistics-tags') this.isDifferentArea()
    if (this.params.pageType === 'salereq') this.isCommerceTagsFlag()
    if (this.params.pageType === 'settlement') this.isDifferentPromoter()
    return this;
  }

  /** 关闭标签回调 */
  afterClose(item: any): void {
    this.tableData.forEach((v, k) => {
      if (deepGet(item, this.filterID) == deepGet(v, this.filterID)) {
        this.tableData[k].checked = false;
      }
    });
    this.checkedArr.forEach((v, k) => {
      if (deepGet(item, this.filterID) == deepGet(v, this.filterID)) {
        this.checkedArr.splice(k, 1);
      }
    });
    if (this.params.pageType === 'logistics-tags') this.isDifferentArea()
    if (this.params.pageType === 'salereq') this.isCommerceTagsFlag()
    if (this.params.pageType === 'settlement') this.isDifferentPromoter()
    this.statisticalCount();
  }

  /** 重置 */
  reset(): void {
    this.isRadio() ? this.clearRadio() : this.clearCheck();
    this.saleRecordFlag = true
  }

  /** 确认回调 */
  confirm(): void {
    if (typeof this.beforeConfirm === 'function') {
      if (this.beforeConfirm(this.checkedArr, this)) {
        this.isLoadingOne = true;
        this.destroyModalInstance();
      }
    } else {
      this.destroyModalInstance();
    }
  }

  /** 关闭销毁实例 */
  destroyModalInstance(): void {
    this.change.emit(join(this.checkedArr, ','));
    this._mr.close(this.checkedArr);
    this._mr.destroy();
    this.isLoadingOne = false;
  }

  /** 清除所有标签 */
  closeAll(): void {
    this.clearCheck();
  }

  /**
   * 点击tree节点
   * @param {NzFormatEmitEvent} event
   */
  treeClick(event: NzFormatEmitEvent): void {
    this.getTableData({ [this.treeParam]: event.node.key });
  }

  /**
   * 点击树节点 Checkbox 触发
   * @param {NzFormatEmitEvent} event
   */
  treeCheck(event: NzFormatEmitEvent): void { }

  /**
   * 搜索
   * @param event
   */
  searchFrom(value: any): void {
    this.params = assign({}, this.params, value);
    this.getTableData(this.params);
  }

  /**
   * 搜索重置
   */
  searchReset(value: any): void {
    Object.keys(this.searchSchema.properties).forEach(key => {
      delete this.params[key];
    });
    this.params = assign({}, this.params, value);

    this.getTableData();
  }

  /** 固定列 */
  private fixedCoerce(list: FSColumn[]) {
    const countReduce = (a: number, b: FSColumn) =>
      a + +b.width!.toString().replace('px', '');
    // left width
    list
      .filter(w => w.fixed && w.fixed === 'left' && w.width)
      .forEach(
        (item, idx) =>
          (item._left = list.slice(0, idx).reduce(countReduce, 0) + 'px'),
      );
    // right width
    list
      .filter(w => w.fixed && w.fixed === 'right' && w.width)
      .reverse()
      .forEach(
        (item, idx) =>
        (item._right =
          (idx > 0 ? list.slice(-idx).reduce(countReduce, 0) : 0) + 'px'),
      );
  }

  /** 当无内容时新增按钮事件 */
  noResultAdd(): void {
    if (typeof this.noResultAddFunCallback === 'function') {
      this.noResultAddFunCallback(this);
    } else {
      console.error(`noResultAddFunCallback 不是函数`);
    }
  }

  get isNoResultAdd(): boolean {
    return (
      this.noResultAddFunCallback &&
      typeof this.noResultAddFunCallback === 'function'
    );
  }

  // 物流标签判断是否有市区不同
  isDifferentArea() {
    if (this.checkedArr.length > 0) {
      this.logisticsTagsFlag = this.checkIfAreaPathSame(this.checkedArr)
    }
  }
  // 电商订单判断按钮disabled
  isCommerceTagsFlag() {
    // 判断数组中所有对象的指定属性是否相同
    if (this.checkedArr.length > 0) {
      const firstItem = this.checkedArr[0].order_data;
      const fieldsToCompare = ['providerName', 'drugstoreName', 'recvPhone', 'address'];

      this.commerceTagsFlag = this.checkedArr.every(item =>
        fieldsToCompare.every(field =>
          item.order_data[field] === firstItem[field]
        )
      );
    }
  }

  // 结算台账下推广人是否相同
  isDifferentPromoter() {
    if (this.checkedArr.length > 0) {
      this.saleRecordFlag = this.checkIfValuesAreSame2(this.checkedArr, 'promoter_id')
    }
  }

  checkIfValuesAreSame2(arr, valueKey) {
    const firstValue = arr[0][valueKey];
    for (let i = 1; i < arr.length; i++) {
      if (arr[i][valueKey] !== firstValue) {
        return false;
      }
    }
    return true;
  }
  // 判断数组中所有对象的sendto_area_path[1]是否相同
  checkIfAreaPathSame(arr: any[]) {
    if (!arr || arr.length === 0) return true;
    const firstValue = arr[0].sendto_area_path[1];
    return arr.every(item => item.sendto_area_path[1] === firstValue);
  }
}
