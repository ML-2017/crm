import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema, SFSchemaEnum } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { twoRateService } from '../../../../service/two-rate.service';
import { year, month } from '../../../../utils/utils-function';
import { SaleActionTwoRateEditComponent } from '../edit/edit.component';
import { SaleActionTwoRateCheckFlowComponent } from '../check-flow/check-flow.component';
import { SaleActionTwoRateFlowPutComponent } from '../flow-put/flow-put.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
@Component({
  selector: 'app-sale-action-two-rate-list',
  templateUrl: './list.component.html',
  styleUrls: ['../list.less'],
})
export class SaleActionTwoRateListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/two_rate/list';
  exportUrl: string = '/sales_behavior/two_rate/export';
  /** 年份 */
  year: number = new Date().getFullYear();
  /** 年份选项 */
  yearOptions: SFSchemaEnum[] = year(2020).map((m) => {
    return {
      label: `${m}年`,
      value: m,
    }
  });
  /** 月份 */
  filler_month: string = (new Date().getMonth() + 1).toString().padStart(2, '0');
  /** 月份选项 */
  monthOptions: SFSchemaEnum[] = month().map((m) => {
    return {
      label: `${m}月`,
      value: m,
    }
  });
  isExpandAll: boolean = false;
  month_list = [];
  params = {
    filler_month: `${new Date().getFullYear()}-${(new Date().getMonth() + 1).toString().padStart(2, '0')}`,
  }
  searchSchema: SFSchema = {
    properties: {
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY',
        }
      },
      due_date: {
        type: 'string',
        title: '进院月份',
        ui: {
          widget: 'date',
          mode: 'month',
          format: 'YYYY-MM',
        }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      creator: {
        type: 'string',
        title: '区域负责人',
        ui: {
          placeholder: '请输入区域负责人',
        },
      },
      'region[]': {
        type: 'number',
        title: '省/市',
        enum: this.cacheService.getNone('city'),
        ui: {
          placeholder: '请选择省/市',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      terminal_name: {
        type: 'string',
        title: '医院全称',
        ui: {
          placeholder: '请输入医院全称',
        },
      },
      level_id: {
        type: 'string',
        title: '医院级别',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
        ui: {
          placeholder: '请选择医院级别',
          widget: 'select',
          allowClear: true,
        },
      },
      goods_name: {
        type: 'string',
        title: '产品名称',
        ui: {
          placeholder: '请输入产品名称',
        },
      },
      goods_spec: {
        type: 'string',
        title: '规格',
        ui: {
          placeholder: '请输入规格',
        },
      },
      promoter: {
        type: 'string',
        title: '客户',
        ui: {
          placeholder: '请输入客户',
        },
      },
      delivery_company_name: {
        type: 'string',
        title: '配送商业',
        ui: {
          placeholder: '请输入配送商业',
        },
      },
      terminal_type: {
        type: 'string',
        title: '医院分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL.HOSPITAL_TYPE'],
        ui: {
          placeholder: '请选择医院分类',
          widget: 'select',
          allowClear: true,
        },
      },
      is_bg: {
        type: 'string',
        title: '标杆医院',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          placeholder: '请选择标杆医院',
          widget: 'select',
          allowClear: true,
        },
      }
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left', render: 'id', renderTitle: 'id_title' },
    {
      title: '年度',
      index: 'year',
    },
    { title: '进院月份', index: 'due_date' },
    { title: '部门', render: 'dept' },
    { title: '区域负责人', render: 'manager' },
    { title: '省份', index: 'terminal.province_name' },
    { title: '城市', index: 'terminal.city_name' },
    { title: '终端名称', render: 'terminal' },
    { title: '级别', index: 'terminal.level_name' },
    { title: '产品名称', render: 'goods' },
    { title: '产品规格', index: 'goods.type' },
    { title: '销售统计来源', index: 'source_txt' },
    { title: '推广人', render: 'promoter' },
    { title: '配送商业', index: 'delivery_company_name' },
    { title: '最高限额', index: 'max_number' },
    {
      title: '合计', index: 'total_number',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: this.filler_month, type: 'year' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '月均', index: 'month_avg_number'
    },
    { title: '去年月均', index: 'last_year_month_avg_number' },
    { title: '医院分类', index: 'terminal_type_txt' },
    { title: '销量区间', index: 'sale_range' },
    { title: '单点增长率(百分比)', index: 'single_add_rate' },
    { title: '目标销量(月均/盒)', index: 'target_number' },
    { title: '标杆医院(是/否)', render: 'is_bg' },
    { title: '备注', index: 'mark' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          text: '提报销量',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(SaleActionTwoRateFlowPutComponent, { record }, { size: 1000 })
              .subscribe(() => this.reload());
          },
        },
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .create(SaleActionTwoRateEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          iif: item => item._auth.delete,
          click: (record) => {
            this._twoRateService.removeTwoRate([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        }
      ],
    },

  ];

  columnsDtl: STColumn[] = [
    {
      title: '1月', index: 'm1',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '01', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '2月', index: 'm2',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '02', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '3月', index: 'm3',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '03', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '4月', index: 'm4',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '04', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '5月', index: 'm5',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '05', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '6月', index: 'm6',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '06', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '7月', index: 'm7',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '07', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '8月', index: 'm8',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '08', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '9月', index: 'm9',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '09', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '10月', index: 'm10',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '10', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '11月', index: 'm11',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '11', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    {
      title: '12月', index: 'm12',
      type: 'link',
      click: item => {
        this.modal.create(SaleActionTwoRateCheckFlowComponent, { record: item, filter_month: '12', type: 'month' }, { size: 1200 }).subscribe(() => { });
      },
    },
    { title: '处方达标(是/否)', index: 'cf_db_rate' },
    { title: '病区覆盖(是/否)', index: 'bq_fg_rate' },
    { title: '急诊覆盖(是/否)', index: 'jz_fg_rate' },
  ]

  constructor(private _injector: Injector,
    private _twoRateService: twoRateService,) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 明细响应数据预处理函数钩子
   * @param {STData[]} data
   * @returns {STData[]}
   */
  resprocessCallback(data: STData[]): STData[] {
    return data.map(m => {
      m.month_list = [];
      const extended_month_data = {
        ...m.month_data,
        cf_db_rate: m.cf_db_rate,
        bq_fg_rate: m.bq_fg_rate,
        jz_fg_rate: m.jz_fg_rate,
        id: m.id,
        year: m.year,
        terminal: m.terminal,
        goods: m.goods,
      };
      m.month_list.push(
        extended_month_data,
      )
      if (this.isExpandAll) {
        m.expand = true;
      } else {
        m.expand = false;
      }
      return m;
    });
  }

  /** 年份搜索 */
  yearChange(): void {
    this.params.filler_month = `${this.year}-${this.filler_month}`
    this.reload();
  }

  /**月份搜索 */
  monthChange(): void {
    this.params.filler_month = `${this.year}-${this.filler_month}`
    this.reload();
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SaleActionTwoRateEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '两率表',
        url: '/sales_behavior/two_rate/import',
        tempUrl: '/sales_behavior/two_rate/downloadTpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '两率表导入成功',
          failTitle: '两率表导入失败',
          downloadTitle: '失败两率表信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }

  /** 导入提报销量 */
  importFlow(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '提报销量',
        url: '/sales_behavior/two_rate_tb/import',
        tempUrl: '/sales_behavior/two_rate_tb/downloadTpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '提报销量导入成功',
          failTitle: '提报销量导入失败',
          downloadTitle: '失败提报销量信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }

  /** 查看dtl数据 */
  rowExpand(item: STData): void {
    item.expand = !item.expand;
  }

  /** 批量查看dtl */
  expandAll(): void {
    this.isExpandAll = !this.isExpandAll;
    this.st.reload()
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._twoRateService.removeTwoRate(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
