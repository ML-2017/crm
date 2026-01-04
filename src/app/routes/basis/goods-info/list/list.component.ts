import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisGoodsInfoEditComponent } from '../edit/edit.component';
import { MainDataBindTerminalComponent } from '../bind-terminal/bind-terminal.component';
import { GoodsService } from '../../../../service/goods.service';
import { BasisGoodsInfoBusinessWhiteComponent } from '../business-white/business-white.component';
import { BasisGoodsInfoBusinessProvinceComponent } from '../business-province/business-province.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import {
  transformSTColumnFilterMenu,
  transformDdlFilter,
} from '../../../../utils/utils-function';
import { BasisGoodsInfoBatchBusinessWhiteComponent } from '../batch-business-white/batch-business-white.component';
import { BatchStatusChangeForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-basis-dept-goods-list',
  templateUrl: './list.component.html',
})
export class BasisGoodsInfoListComponent extends TableBasis implements OnInit {
  url: string = `/goods/dg/list`;
  searchSchema: SFSchema = {
    properties: {
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请输入货品ID' }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' }
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' }
      },
      dept_id: {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'tree-select',
          placeholder: '请选择部门',
          multiple: false,
          defaultExpandAll: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: { widget: 'select', placeholder: '请选择所属公司', allowClear: true }
      },
      is_major: {
        type: 'string',
        title: '是否重点产品',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择是否重点产品',
          allowClear: true
        }
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    {
      title: '所属公司', index: 'goods.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '货品ID', index: 'goods.id' },
    { title: '货品名称', index: 'goods.name' },
    {
      title: '部门信息',
      render: 'goods_dept',
      filter: {
        key: 'goods_dept_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('goods_dept_all'), 'name', 'id'),
        multiple: false,
      },
    },
    { title: '规格', index: 'goods.type', width: '200px' },
    { title: '基础价', index: 'base_price' },
    { title: '参考价', index: 'ref_price' },
    { title: '参考价分值', index: 'ref_price_point' },
    {
      title: '分值计算方式',
      render: 'point',
      index: 'point_type',
      filter: {
        menus: transformDdlFilter(this.cacheService.getNone('ddl')['DEPT_GOODS.POINT_TYPE']),
        multiple: false,
      },
    },
    {
      title: '开单商业控制', index: 'business_type_name',
      filter: {
        key: 'business_type',
        menus: transformDdlFilter(this.cacheService.getNone('ddl')['DEPT_GOODS.BUSINESS_TYPE']),
        multiple: false,
      }
    },
    {
      title: '开单省份控制', index: 'is_control_province_txt',
      filter: {
        key: 'is_control_province',
        menus: transformDdlFilter(this.cacheService.getNone('ddl')['DEPT_GOODS.SET_PROVINCE']),
        multiple: false,
      }
    },
    {
      title: '是否重点产品', index: 'is_major', type: 'tag',
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
      tag: {
        0: { text: '否', color: 'red' },
        1: { text: '是', color: 'green' },
      }
    },
    { title: '标准产品规则', index: 'stander_spec' },
    {
      title: '状态', index: 'status_name', render: 'status', filter: {
        key: 'status',
        menus: [{ text: '正常', value: 1 }, { text: '禁用', value: 0 }],
        multiple: false,
      },
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['goodsdept.edit', 'dept_goods_terminal_target.bind']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisGoodsInfoEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          acl: {
            ability: ['dept_goods_terminal_target.bind'],
          },
          text: '设定目标市场',
          click: (record) => {
            this.modal.create(MainDataBindTerminalComponent, { record }, { size: 1400 }).subscribe(() => this.reload());
          }
        },
        {
          iif: (item) => item.business_type != 0,
          text: (item) => `<span>${item.business_type === 1 ? '商业白名单' : '商业黑名单'}</span>`,
          click: (record) => {
            this.modal.create(BasisGoodsInfoBusinessWhiteComponent, { record }, { size: 1200 }).subscribe(() => this.reload());
          }
        },
        {
          iif: (item) => item.is_control_province != 0,
          text: '指定省份',
          click: (record) => {
            this.modal.create(BasisGoodsInfoBusinessProvinceComponent, { i: { id: 0 }, record }, { size: 800 }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _goodsService: GoodsService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 新增
   */
  add() {
    this.modal
      .createStatic(BasisGoodsInfoEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 批量删除
   */
  remove(): void {
    const ids = this.selectedRows.map(v => v.id);
    this._goodsService.removeGoodInfo(ids).subscribe((res) => {
      this.reload();
    });
  }

  changeStatus(value, row): void {
    row.loading = true;
    let params = {
      status: value
    }
    this._goodsService.editStatus(row.id, params).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
  /**
   * 批量设置商业公司黑/白名单
   */
  batchBusinessWhite(): void {
    this.modal
      .createStatic(BasisGoodsInfoBatchBusinessWhiteComponent, { i: { id: 0 } }, { size: 700 })
      .subscribe(() => this.st.reload());
  }
  /**批量启用禁用 */
  enable(): void {
    const ids = this.selectedRows.map(v => v.id);
    let params: BatchStatusChangeForm = {
      ids: ids,
      status: 1
    }
    this._goodsService.batchStatusChange(params).subscribe((res) => {
      this.reload();
    });
  }
  disable(): void {
    const ids = this.selectedRows.map(v => v.id);
    let params: BatchStatusChangeForm = {
      ids: ids,
      status: 0
    }
    this._goodsService.batchStatusChange(params).subscribe((res) => {
      this.reload();
    });
  }
  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '货品信息',
        fileName: '货品信息导入模板',
        url: '/goods/dg/import',
        tempUrl: '/goods/dg/download_tpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '货品信息导入成功',
          failTitle: '货品信息导入失败',
          downloadTitle: '失败货品信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
}
