import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { year } from '../../../../utils/utils-function';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-achie-major-products-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class AchieMajorProductsListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/important_products_target/list';
  exportUrl: string = '/sales_behavior/important_products_target/export';
  // 年份
  year: number = new Date().getFullYear();
  // 年份列表
  yearOptions: Array<{ label: string; value: string | number }> = year(
    this.year - 4,
    this.year + 4,
  ).map(m => ({
    label: `${m}年`,
    value: m,
  }));
  dept_data: any = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请填写ID' },
      },
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY',
        }
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: { widget: 'select', allowClear: true, placeholder: '请选择所属公司' },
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
      goods_class_name: {
        type: 'string',
        title: '产品',
        ui: { placeholder: '请输入产品名称' },
      },
      type: {
        type: 'string',
        title: '指标类别',
        enum: this.cacheService.getNone('ddl')['SALE_BEHAVIOR.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择指标类别',
          allowClear: true,
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '年度', index: 'year' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '产品', index: 'goods_class.name' },
    {
      title: '指标类别', index: 'type_text',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_BEHAVIOR.TYPE'], 'label', 'value'),
        multiple: false,
      }
    },

    { title: '1月', render: 'month_1' },
    { title: '2月', render: 'month_2' },
    { title: '3月', render: 'month_3' },
    { title: '4月', render: 'month_4' },
    { title: '5月', render: 'month_5' },
    { title: '6月', render: 'month_6' },
    { title: '7月', render: 'month_7' },
    { title: '8月', render: 'month_8' },
    { title: '9月', render: 'month_9' },
    { title: '10月', render: 'month_10' },
    { title: '11月', render: 'month_11' },
    { title: '12月', render: 'month_12' },
  ];

  constructor(
    private _achieService: AchieService,
    private _injector: Injector,
    public fullSpinService: FullSpinService) {
    super(_injector);
  }

  ngOnInit(): void {
  }
  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '会议指标',
        url: '/sales_behavior/conferences_target/import',
        tempUrl: '/sales_behavior/conferences_target/downloadTpl',
        tempParams: {},
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.removeConferencesTarget(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  setColor(value1, value2) {
    if (parseFloat(value1) > parseFloat(value2)) {
      return 'red'
    } else if (parseFloat(value1) < parseFloat(value2)) {
      return 'green'
    }
  }
}
