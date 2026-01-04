import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { AchieBehaviorMedicalEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { year } from '../../../../utils/utils-function';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-achie-behavior-medical-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class AchieBehaviorMedicalListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/behavior_target/list';
  exportUrl: string = '/sales_behavior/behavior_target/export';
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
      user_name: {
        type: 'string',
        title: '推广经理',
        ui: { placeholder: '请填写推广经理' },
      },

      type: {
        type: 'string',
        title: '类别',
        enum: [
          { label: '科会', value: 1 },
          { label: '协访', value: 2 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择类别'
        },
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

    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '推广经理', index: 'user.name' },
    {
      title: '类别', index: 'type_text',
      filter: {
        key: 'type',
        menus: [
          { text: '科会', value: 1 },
          { text: '协访', value: 2 },
        ],
        multiple: false,
      },
    },
    { title: '大区', index: 'big_area.name' },
    { title: '分公司', index: 'branch_office.name' },
    { title: '省份', index: 'province' },
    { title: '产品线', index: 'branching_text' },
    { title: '年份', index: 'year' },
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
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(AchieBehaviorMedicalEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
      ]
    }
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
        title: '医学市场部行为指标',
        url: '/sales_behavior/behavior_target/import',
        tempUrl: '/sales_behavior/behavior_target/downloadTpl',
        tempParams: {},
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(AchieBehaviorMedicalEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.removeMedicalarget(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
