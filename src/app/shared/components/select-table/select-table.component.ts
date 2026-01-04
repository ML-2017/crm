import {
  Component,
  OnInit,
  AfterViewInit,
  OnChanges,
  Input,
  forwardRef,
  EventEmitter,
  Output,
  ViewChild,
  TemplateRef,
  SimpleChanges,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Observable } from 'rxjs';
import { SFSchema, SFUISchema, SFSchemaEnumType } from '@delon/form';
import { selectTableConfig } from './select-table.config';
import { ModalHelper } from '@delon/theme';
import { join, isArray, first, isEmpty, assign, isEqual } from 'lodash';
import { ContentComponent } from './content/content';
import { deepGet } from '../../../utils/utils-function';
import {
  FSColumn,
  treeConfig,
  TableConfig,
  ColIcon,
} from '../../../interface/component/select-table.interface';

@Component({
  selector: 'fs-select-table',
  templateUrl: './select-table.component.html',
  styleUrls: ['./select-table.component.less'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectTableComponent),
      multi: true,
    },
  ],
  host: {
    '[class.select-table-wrap]': 'true',
  },
})
export class SelectTableComponent
  implements ControlValueAccessor, OnChanges, OnInit, AfterViewInit {
  @Input() data: any;
  @Input() type: 'input' | 'button' = 'input';
  @Input() placeholder: string = '请选择';
  /** 表格滚动 */
  @Input() scroll: { x?: string; y?: string };
  /** 配置请求url */
  @Input() url: string;
  /** 请求参数配置 */
  @Input() params: any;
  /** 行类名 */
  @Input() rowClassName: (item: any, i: number) => string;
  /** 数据预处理 */
  @Input() resProcess: (item: any[]) => any[];
  /** 格式化列值 */
  @Input() format: (item: any, col: FSColumn) => string;
  /** 当无内容时新增按钮调用函数 */
  @Input() noResultAddFunCallback: () => void;
  /** 点击按查询按钮时回调函数 */
  @Input() confirmQueryFruit: (item: any) => void;
  /** 点击确认按钮|双击行确认后回调 */
  @Input() beforeConfirm: (item: any | any[], instance) => boolean;
  /** 是否显示按查询结果按钮 */
  @Input() isShowQueryBtn: boolean;
  /** 模态框大小 */
  @Input() modalSize: 'sm' | 'md' | 'lg' | 'xl' | number = 'lg';
  /** 表格列 */
  @Input() tableColumn: FSColumn;
  /** tree 配置 */
  @Input() treeConfig: treeConfig;
  /** 自定义左侧树筛选参数 */
  @Input() treeParam: string = 'dep';
  /** 树数据 */
  @Input() treeData: SFSchemaEnumType[];
  /** table 配置 */
  @Input() tableConfig: TableConfig;
  /** 自定义搜索参数 */
  @Input() searchParam: string = 'keyword';
  /** search schema */
  @Input() searchSchema: SFSchema;
  /** search ui */
  @Input() searchUi: SFUISchema;
  /** show search */
  @Input() isShowSearch: boolean = true;
  /** show tags */
  @Input() showTags: any[];
  /** show table */
  @Input() showTable: any[];
  /** disabled */
  @Input() disabled: boolean;
  /** 由于传进来的对象层级的未知性, 故可指定组件返回字段值 */
  @Input() specify_id: string;
  /** 由于传进来的对象层级的未知性, 故有时需配置指定id */
  @Input() filter_id: string = 'id';
  /** 回显示数据是获取的完整数据 */
  @Input() attr_path: string;
  /** 由于传进来的对象层级的未知性, 故有时需配置指定name */
  @Input() filter_name: string = 'name';
  /** 多选时标签显示数据路径 */
  @Input() checkboxTagPath: string = 'name';
  /** 列图标配置 */
  @Input() icon: ColIcon;
  /** 异步数据 */
  @Input() asyncData: (input?: any) => Observable<SFSchemaEnumType[]>;
  /** 输入内容改变事件 */
  @Output() selectChange: EventEmitter<any[]> = new EventEmitter();
  /** 清除选项时 */
  @Output() clearChange: EventEmitter<void> = new EventEmitter();
  deepGet: (
    obj: any,
    path: string | string[] | null | undefined,
  ) => any = deepGet;
  /** 文本框显示值 */
  inputValue: string;
  /** 已选项 */
  items: any[] = [];
  /** 当多选时可能数据量过大导致内容撑得过高, 固设定超六条就收起 */
  isdevelop: boolean = true;
  @ViewChild('headerTpl', { static: true }) headerTpl: TemplateRef<any>;

  onChange: (value: number | number[]) => void = () => null;
  onTouched: () => void = () => null;

  constructor(private _modal: ModalHelper) {
    if (!this.searchUi) {
      this.searchUi = {
        '*': {
          grid: {
            span: 12,
          },
        },
      };
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!isEmpty(changes.data && changes.data.currentValue)) {
      const data = Array.isArray(changes.data.currentValue)
        ? changes.data.currentValue
        : [changes.data.currentValue];
      if (!isEqual(this.items, data)) {
        this.items = data;
        this.updateData(data);
      }
    }
  }

  ngOnInit(): void {
    this.treeConfig = assign({}, selectTableConfig.tree, this.treeConfig);
    this.tableConfig = assign({}, selectTableConfig.table, this.tableConfig);
    if (!this.url || !this.tableColumn) {
      this.disabled = true;
      console.error('<fs-select-table> 组件必须url,tableColumn为必传参数');
    }
    if (typeof this.asyncData === 'function') {
      this.asyncData().subscribe(res => {
        this.treeData = res;
      });
    }
  }

  ngAfterViewInit(): void {}

  /** 获取已选项id集合 */
  getIds(): number[] {
    return this.items.map(m => m.id);
  }

  /** 获取已选项集合 */
  getSelectItems(): any[] {
    return this.items;
  }

  /** 点击选择框 */
  select(): void {
    if (!this.url || !this.tableColumn || this.disabled) return;
    this._modal
      .create(
        ContentComponent,
        {
          url: this.url,
          params:
            typeof this.params === 'function' ? this.params() : this.params,
          scroll: this.scroll,
          searchParam: this.searchParam,
          treeData: this.treeData,
          treeParam: this.treeParam,
          searchSchema: this.searchSchema,
          searchUi: this.searchUi,
          isShowSearch: this.isShowSearch,
          tableColumn: this.tableColumn,
          treeConfig: this.treeConfig,
          tableConfig: this.tableConfig,
          currentSelected: this.items,
          filterID: this.filter_id,
          filterName: this.filter_name,
          checkboxTagPath: this.checkboxTagPath,
          rowClassName: this.rowClassName,
          resProcess: this.resProcess,
          noResultAddFunCallback: this.noResultAddFunCallback,
          confirmQueryFruit: this.confirmQueryFruit,
          beforeConfirm: this.beforeConfirm,
          icon: this.icon,
          isShowQueryBtn: this.isShowQueryBtn,
        },
        {
          size: this.modalSize,
          modalOptions: {
            nzTitle: this.headerTpl,
            nzClassName: 'select-table-modal',
          },
        },
      )
      .subscribe(data => {
        this.items = data;
        this.updateData(data);
      });
  }

  /**
   * 是否多选
   * @returns {boolean}
   */
  get isMultiple(): boolean {
    return this.tableColumn.some(v => v.type === 'checkbox');
  }

  /**
   * 模拟文本框ClassName
   * @returns {string}
   */
  get mockInputObjCss(): string {
    if (this.inputValue) {
      return this.isMultiple ? 'mockInput multiple' : 'mockInput';
    } else {
      return this.isMultiple
        ? 'mockInput multiple placeholder'
        : 'mockInput placeholder';
    }
  }

  /**
   * 更新
   * @param {any[]} data
   */
  updateData(data: any[]): void {
    setTimeout(() => {
      const ids = data.map(m =>
        this.specify_id
          ? deepGet(m, this.specify_id)
          : deepGet(m, this.filter_id),
      );
      this.inputValue = this.setInputValue(data);
      if (!isEmpty(ids)) {
        this.onChange(
          this.tableColumn.some(v => v.type === 'checkbox') ? ids : first(ids),
        );
      } else {
        this.onChange(null);
      }
      this.selectChange.emit(data);
    }, 10);
  }

  /** 清除当选择选择项 */
  clear(): void {
    this.items = [];
    this.updateData([]);
    this.clearChange.emit();
  }

  /**
   * 删除
   * @param {item} any
   */
  remove(item: any): void {
    this.items.forEach((val, key) => {
      if (deepGet(item, this.filter_id) == deepGet(val, this.filter_id)) {
        this.items.splice(key, 1);
      }
    });
    this.updateData(this.items);
  }

  /**
   * 设置文本框值
   * @param {any} data
   */
  setInputValue(data): string {
    let values: string;
    if (isArray(data)) {
      values = join(
        data.map(m => deepGet(m[this.attr_path] || m, this.filter_name)),
        '，',
      );
    } else {
      values = deepGet(data[this.attr_path] || data, this.filter_name);
    }
    return (this.inputValue = values);
  }

  /**
   * 将模型中的新值写入视图或 DOM 属性中
   * @param {any | any[]} value
   */
  writeValue(value: any | any[]) {
    this.inputValue = value;
    if (!value) {
      this.items = [];
    }
  }

  /**
   * 注册控制值更改时调用的函数
   * @param {(value: number | number[]) => void)} fn
   */
  registerOnChange(fn: (value: number | number[]) => void): void {
    this.onChange = fn;
  }

  /**
   * 注册当控件被访问时调用的函数
   * @param {fn: () => void} fn
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * 禁用元素
   */
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  /**
   * 当多选时可能数据量过大导致内容撑得过高, 固设定超六条就收起
   */
  develop(): void {
    this.isdevelop = !this.isdevelop;
  }
}
