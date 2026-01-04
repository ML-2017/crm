import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MainDataTerminalManageEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { MainDataService } from '../../../../service/main-data.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { MainDataTerminalManageDetailComponent } from '../detail/detail.component';
import { MainDataTerminalManageTerminalMergeComponent } from '../terminal-merge/terminal-merge.component';

@Component({
  selector: 'app-terminal-manage-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class MainDataTerminalManageListComponent extends TableBasis implements OnInit {
  url: string = '/alias/sys_terminal/list';
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
        }
      },
      op_code: {
        type: 'string',
        title: '终端编码',
        ui: {
          placeholder: '请输入终端编码',
        }
      },
      big_type: {
        type: 'string',
        title: '一级分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择一级分类',
          allowClear: true,
        }
      },
      type_id: {
        type: 'string',
        title: '二级分类',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择二级分类',
          allowClear: true,
        }
      },
      category_id: {
        type: 'string',
        title: '三级分类',
        enum: this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'],
        ui: {
          widget: 'select',
          placeholder: '请选择三级分类',
          allowClear: true,
        }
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
      'region[]': {
        type: 'number',
        title: '省市区',
        enum: this.cacheService.getNone('district'),
        ui: {
          placeholder: '请选择省市区',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      level_id: {
        type: 'string',
        title: '终端等级',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
        ui: {
          widget: 'select',
          placeholder: '请选择终端等级',
          allowClear: true,
        }
      },
      'ranks[]': {
        type: 'string',
        title: '排名',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择排名',
          mode: 'multiple',
        },
        enum: this.cacheService.getNone('ddl')['TERMINAL_RANK_TYPE'],
      },
      stores_num: {
        type: 'string',
        title: '门店家数',
        enum: this.cacheService.getNone('ddl')['TERMINAL_STORES_NUM_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择门店家数',
          allowClear: true,
        }
      },
      annual_turnover: {
        type: 'string',
        title: '年销售额',
        enum: this.cacheService.getNone('ddl')['TERMINAL_ANNUAL_TURNOVER_TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择年销售额',
          allowClear: true,
        }
      },
      city_level: {
        type: 'string',
        title: '城市级别',
        enum: this.cacheService.getNone('ddl')['CITY_LEVEL'],
        ui: {
          widget: 'select',
          placeholder: '请选择城市级别',
          allowClear: true,
        }
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '启用', value: '1' },
          { label: '停用', value: '0' },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '终端名称', index: 'name', render: 'name' },
    {
      title: '一级分类', index: 'big_type_name',
      filter: {
        key: 'big_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '二级分类', index: 'type_name',
      filter: {
        key: 'type_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['INDUSTRY.TYPE'], 'label', 'value'),
      },
    },
    {
      title: '三级分类', index: 'category_name',
      filter: {
        key: 'category_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'], 'label', 'value'),
      },
    },
    {
      title: '终端性质', index: 'property_name',
      filter: {
        key: 'property_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'], 'label', 'value'),
      },
    },
    {
      title: '终端等级', index: 'level_name',
      filter: {
        key: 'level_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.LEVEL'], 'label', 'value'),
      },
    },
    { title: '省市区县', index: 'province_name', render: 'region' },
    {
      title: '是否标杆', index: 'is_benchmark', render: 'is_benchmark',
      filter: {
        key: 'is_benchmark',
        multiple: false,
        menus: [
          { text: '是', value: '1' },
          { text: '否', value: '0' },
        ],
      },
    },
    {
      title: '排名', index: 'rank_text',
      filter: {
        key: 'rank',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_RANK_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '门店家数', index: 'stores_num_text',
      filter: {
        key: 'stores_num',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_STORES_NUM_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '年销售额', index: 'annual_turnover_text',
      filter: {
        key: 'annual_turnover',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_ANNUAL_TURNOVER_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '城市级别', index: 'city_level_text',
      filter: {
        key: 'city_level',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['CITY_LEVEL'], 'label', 'value'),
      },
    },
    {
      title: '辖区人口数', index: 'population_text',
      filter: {
        key: 'population',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_POPULATION_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '终端分级', index: 'grade_text',
      filter: {
        key: 'grade',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_GRADE_TYPE'], 'label', 'value'),
      },
    },
    {
      title: '状态', index: 'status_text',
      filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '启用', value: '1' },
          { text: '停用', value: '0' },
        ],
      },
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(MainDataTerminalManageEditComponent, { record }, { size: 1360 }).subscribe(() => this.reload());
          }
        },
        {
          text: '查看',
          click: (record) => {
            this.modal.create(MainDataTerminalManageDetailComponent, { record }, { size: 1360 }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _mainDataService: MainDataService) {
    super(_injector);
  }

  add(): void {
    this.modal.create(MainDataTerminalManageEditComponent, { i: { id: 0 } }, { size: 1360 }).subscribe(() => this.reload());
  }

  /** 导入 */
  import(): void {
    this.modal
      .createStatic(ImportFileComponent,
        {
          title: '终端导入',
          fileName: '终端导入模板',
          url: '/alias/sys_terminal/import',
          tempUrl: '/alias/sys_terminal/downloadTpl',
          tempParams: {},
          showResult: true,
          resultParams: {
            successTitle: '终端导入成功',
            failTitle: '终端导入失败',
            downloadTitle: '失败终端信息',
            url: '',
          },
        }, { size: 'sm' })
      .subscribe(() => this.reload());
  }

  /** 批量修改商业公司状态 */
  businessManageChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._mainDataService.terminalManageChangeStatus(ids, status).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  ngOnInit(): void { }

  /**终端合并 */
  merge(): void {
    this.modal.create(MainDataTerminalManageTerminalMergeComponent, { record: this.selectedRows }, { size: 1000 }).subscribe(() => this.reload());
  }
}
