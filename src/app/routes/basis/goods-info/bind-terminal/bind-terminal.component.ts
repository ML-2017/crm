import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STChange, STColumn, STData, STPage, STRes, STComponent } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { uniqBy, last, pickBy, isNull } from 'lodash';
import { DrawerHelper } from '@delon/theme';
import { CacheService } from '@delon/cache';
import { IndustryService } from '../../../../service/industry.service';
import { GoodsService } from '../../../../service/goods.service';
import { formatTreeData } from '../../../../utils/utils-function';
import { GoodsDeptBindTerminalForm, GoodsDeptDeleteBindTerminalForm } from '../../../../interface/from.interface';
import { AdvancedSearchComponent } from '../../../../shared/components/advanced-search/advanced-search.component';

@Component({
  selector: 'app-bind-terminal',
  templateUrl: './bind-terminal.component.html',
  styleUrls: ['./bind-terminal.component.less'],
})
export class MainDataBindTerminalComponent implements OnInit {
  // 主表数据
  record: any = null;
  // 行业终端地址
  leftUrl: string = null;
  // 已绑定目标终端地址
  rightUrl: string = null;
  // 左侧已选数据
  leftSelectedData: any = {};
  // 右侧已选数据
  rightSelectedData: any = {};
  // 当前操作
  currentAction: string = null;
  /** 抽屉 */
  drawerService: DrawerHelper;
  // 缓存
  cacheService: CacheService;
  // ST 参数配置
  STConfig: any = {
    size: 'small',
    rowClassName: (record: STData, index) => {
      return index % 2 === 0 ? '' : 'even';
    },
    bordered: true,
    scroll: { x: 'max-content' },
    page: <STPage>{
      front: false,
      toTop: false,
      show: true,
      showSize: true,
      showQuickJumper: true,
      pageSizes: [10, 15, 30, 35, 40, 45, 50, 100, 150, 200],
    },
    pi: 1,
    ps: 10,
    res: <STRes>{
      reName: {
        list: 'data',
        total: 'count',
      },
      process: (data: STData[]) => {
        const ids: number[] = this.objectToOneArray(
          this.currentAction === 'left' ? this.leftSelectedData : this.rightSelectedData
        ).map(m => m.industry_id);

        data.forEach((item) => {
          if (ids.includes(item.industry_id)) {
            item.checked = true;
          }
        });
        return data;
      }
    },
  };

  // 高级查询配置
  searchSchema: SFSchema = {};

  // ST列配置
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '终端名称', index: 'terminal_name' },
    { title: '终端大类', index: 'type_name' },
    { title: '省市区县', index: 'region', render: 'region' },
  ];

  @ViewChild('stLeft', { static: true }) stLeft: STComponent;
  @ViewChild('stRight', { static: true }) stRight: STComponent;

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    private _goodsService: GoodsService,
    private _industryService: IndustryService) {
    this.drawerService = _injector.get(DrawerHelper);
    this.cacheService = _injector.get(CacheService);
    this.searchSchema = {
      properties: {
        name: {
          type: 'string',
          title: '终端名称',
          ui: { placeholder: '请输入终端名称' }
        },
        type_id: {
          type: 'string',
          title: '终端大类',
          enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
          ui: {
            widget: 'select',
            placeholder: '请选择终端大类',
            allowClear: true,
          }
        },
        code: {
          type: 'number',
          title: '省市区',
          enum: formatTreeData(this.cacheService.getNone('district'), (item) => {
            return {
              label: item.label,
              value: item.no,
              children: item.children,
              isLeaf: !item.children
            };
          }),
          ui: {
            placeholder: '请选择省市区',
            widget: 'cascader',
            changeOnSelect: true,
            showSearch: true,
            allowClear: true,
          },
        },
        property_id: {
          type: 'string',
          title: '终端性质',
          enum: this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'],
          ui: {
            widget: 'select',
            placeholder: '请选择终端性质',
            allowClear: true,
          }
        },
      }
    };
  }

  ngOnInit(): void {
    this.leftUrl = `/alias/industry/select?dept_goods_id=${this.record.id}`;
    this.rightUrl = `/goods/dept/terminal_list/${this.record.id}`;
  }

  /** 加载动画 */
  get loading(): boolean {
    return !this.record.id || !this._goodsService.http;
  }

  /**
   * 对象转换一维数据
   * @param {object} data
   * @returns {any[]}
   */
  objectToOneArray(data: object): any[] {
    let newAttr: any[] = [];
    Object.keys(data).forEach((key) => {
      newAttr.push(...data[key]);
    });
    return uniqBy(newAttr, o => o.industry_id);
  }

  /**
   * checkbox变化时回调，参数为当前所选清单
   * @param {Object} list 
   * @param {left|right} direction 
   */
  checkboxChange(list: STChange, direction?: string): void {
    if (list.type === 'checkbox' && direction === 'left') {
      this.currentAction = 'left';
      this.leftSelectedData[list.pi] = list.checkbox;
    } else if (list.type === 'checkbox' && direction === 'right') {
      this.currentAction = 'right';
      this.rightSelectedData[list.pi] = list.checkbox;
    }
  }

  toLeft(): void {
    let params: GoodsDeptDeleteBindTerminalForm = {
      dept_goods_id: this.record.id,
      terminal_ids: this.objectToOneArray(this.rightSelectedData).map(m => m.industry_id)
    }

    this._goodsService.goodsDeptDeleteBindTerminal(params).subscribe((res) => {
      if (res.code === 0) {
        this.stLeft.load();
        this.stRight.load();
        this.stLeft.clearStatus();
        this.stRight.clearStatus();
      }
    });
  }

  toRight(): void {
    let params: GoodsDeptBindTerminalForm = {
      dept_goods_id: this.record.id,
      goods_id: this.record && this.record.goods.id,
      dept_id: this.record && this.record.dept.id,
      terminal_list: this.objectToOneArray(this.leftSelectedData),
    }

    this._goodsService.goodsDeptBindTerminal(params).subscribe((res) => {
      if (res.code === 0) {
        this.stLeft.load();
        this.stRight.load();
        this.stLeft.clearStatus();
        this.stRight.clearStatus();
      }
    });
  }

  /**
     * 模糊搜索
     * @param {value: string, type: 'refurbish'|'search'|'clear'} item
     */
  inputSearch(item: { value: string, type: 'refurbish' | 'search' | 'clear' }): void {
    if (item.type === 'search' || item.type === 'clear') {
      this.stLeft.req.params = pickBy(
        Object.assign({}, this.stLeft.req.params, { keyword: item.value }), (v => !isNull(v) && v !== '')
      );
      this.stLeft.load();
    } else if (item.type === 'refurbish') {
      this.stLeft.clearStatus();
      this.stLeft.load();
    }
  }

  /** 
   * 高级查询
   */
  advancedSearch(schema: SFSchema, searchRecallKey?: string,): void {
    this.drawerService.create('高级搜索', AdvancedSearchComponent,
      {
        searchRecallKey: searchRecallKey,
        schema: schema,
      },
      {
        size: 800,
      }).subscribe((params) => {
        params.code = last(params.code);
        this.stLeft.req.params = params;
        this.stLeft.load();
      });
  }

  close() {
    this._modal.destroy();
  }
}
