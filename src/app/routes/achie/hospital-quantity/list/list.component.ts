import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFSchemaEnum } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { AchieService } from 'app/service/achie.service';
import { sum } from 'lodash';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { AchieHospitalQuantityEditComponent } from '../edit/edit.component';
import { year } from '../../../../utils/utils-function';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AchieHospitalQuantityFlowListComponent } from '../flow-list/flow-list.component';
@Component({
  selector: 'app-achie-hospital-quantity-list',
  templateUrl: './list.component.html',
  styles: [`
    ::ng-deep .month { padding: 0px !important; }
    .item {
      padding: 8px !important;
    }
    .year-select {
      display: flex;
      align-items: center;
    }
    .bottom-line {
      border-bottom: solid 1px #ddd;
    }
  `],
})
export class AchieHospitalQuantityListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/batch_sale_record/pc/select';
  exportUrl: string = '/sales_behavior/batch_sale_record/pc/export';
  @ViewChild('uploadTpl', { static: true }) uploadTpl: TemplateRef<any>;
  @ViewChild(' asyncExport', { static: true })
  /** 年份 */
  uploadYear: number = new Date().getFullYear();

  /** 年份选项 */
  uploadYearOptions: SFSchemaEnum[] = year(2022).map((m) => {
    return {
      label: `${m}年`,
      value: m,
    }
  });

  searchSchema: SFSchema = {
    properties: {
      data_year: {
        title: '年度',
        type: 'string',
        enum: year(null, 2).map((m) => {
          return {
            label: `${m}年`,
            value: m,
          }
        }).reverse(),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择年度',
        },
      },
      principal: {
        title: '责任人',
        type: 'string',
        ui: {
          placeholder: '请输入责任人',
        },
      },
      dept_id: {
        title: '部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          allowClear: true,
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        }
      },
      province_id: {
        type: 'string',
        title: '省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择省份',
          allowClear: true,
        },
      },
      terminal_name: {
        title: '终端名称',
        type: 'string',
        ui: {
          placeholder: '请输入医院名称',
        },
      },
      level_id: {
        type: 'string',
        title: '终端级别',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
        ui: {
          placeholder: '请选择终端级别',
          widget: 'select',
          allowClear: true,
        },
      },
      goods_name: {
        title: '产品名称',
        type: 'string',
        ui: {
          placeholder: '请输入产品名称',
        },
      },
      goods_spec: {
        title: '产品规格',
        type: 'string',
        ui: {
          placeholder: '请输入产品规格',
        },
      },
      lock_quarter: {
        type: 'string',
        title: '锁定季度',
        enum: this.cacheService.getNone('ddl')['QUARTER'],
        ui: {
          placeholder: '请选择锁定季度',
          widget: 'select',
          allowClear: true,
        },
      },
      is_success: {
        type: 'string',
        title: '是否上量成功',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择是否上量成功',
          allowClear: true
        }
      }
    }
  }

  columns: STColumn[] = [
    { title: 'ID', type: 'checkbox', index: 'id', fixed: 'left', left: '0px', },
    {
      title: 'ID', index: 'id', fixed: 'left', left: '0px', width: 60,
    },
    {
      title: '年度', index: 'data_year', fixed: 'left', left: '0px', width: 96,
    },
    { title: '责任人', index: 'principal', render: 'principal' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '省份', index: 'province_name', render: 'region' },
    { title: '终端名称', index: 'terminal', render: 'terminal' },
    {
      title: '终端级别', index: 'level',
      filter: {
        key: 'level_id',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL.LEVEL'], 'label', 'value'),
      },
    },
    { title: '产品', index: 'goods_name', render: 'goods' },
    { title: '上一年形成月销量', index: 'last_year_form_month_sale' },
    { title: '首次开发月份', index: 'first_dev_month' },
    {
      title: '锁定季度', index: 'lock_quarter', render: 'lock_quarter',
      filter: {
        key: 'lock_quarter',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['QUARTER'], 'label', 'value'),
      },
    },
    { title: '取流向月份', render: 'flow_month' },
    {
      title: '是否上量成功', render: 'is_success', filter: {
        multiple: false,
        key: 'is_success',
        menus: [
          { text: '否', value: 0 },
          { text: '是', value: 1 },
        ],
      },
    },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '项目名称', render: 'project', className: 'month' },
    { title: '合计', render: 'total', className: 'month' },
    { title: '1月', render: 'jan', className: 'month' },
    { title: '2月', render: 'feb', className: 'month' },
    { title: '3月', render: 'mar', className: 'month' },
    { title: '4月', render: 'apr', className: 'month' },
    { title: '5月', render: 'may', className: 'month' },
    { title: '6月', render: 'jun', className: 'month' },
    { title: '7月', render: 'jul', className: 'month' },
    { title: '8月', render: 'aug', className: 'month' },
    { title: '9月', render: 'sep', className: 'month' },
    { title: '10月', render: 'oct', className: 'month' },
    { title: '11月', render: 'nov', className: 'month' },
    { title: '12月', render: 'dec', className: 'month' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(AchieHospitalQuantityEditComponent, { record }, { size: 1000 }).subscribe(() => this.reload());
          }
        },
        {
          text: () => `<span class="text-red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          iif: (item) => item._auth.delete,
          click: (item) => {
            this._achieService.hospitalQuantityRemove([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });

          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _achieService: AchieService
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 统计月份合计 */
  monthTotal(monthData: object): string {
    let keys = Object.keys(monthData),
      attr = [];
    keys.forEach((key, i) => {
      if (key != 'this_year') {
        attr.push(parseInt(monthData[key]));
      }
    });
    return sum(attr);
  }

  /** 新增 */
  add(): void {
    this.modal.create(AchieHospitalQuantityEditComponent, { i: { id: 0 } }, { size: 1000 }).subscribe(() => this.reload());
  }

  /** 刷新 */
  refresh(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.hospitalQuantityRefresh(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.hospitalQuantityRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '终端上量指标',
        name: 'files[]',
        multiple: true,
        extraContentTpl: this.uploadTpl,
        tempUrl: '/sales_behavior/batch_sale_record/pc/tpl',
        fileName: '终端上量指标模板',
        url: `/sales_behavior/batch_sale_record/pc/import`,
        uploadParams: { year: () => this.uploadYear }
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }
  /** 查看流向 */
  checkoutFlow(id, monthNum, month): void {
    if (monthNum > 0) {
      let record = {
        id: id,
        month: month
      }
      this.modal.create(AchieHospitalQuantityFlowListComponent, { record }, { size: 1300 }).subscribe(() => this.reload());
    }
  }
}
