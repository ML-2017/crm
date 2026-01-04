import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { AchieMeetingEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { year } from '../../../../utils/utils-function';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-achie-meeting-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class AchieMeetingListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/conferences_target/list';
  exportUrl: string = '/sales_behavior/conferences_target/export';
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
        title: '责任人',
        ui: { placeholder: '请填写责任人' },
      },
      branching_ids: {
        type: 'string',
        title: '产品线',
        enum: this.cacheService.getNone('ddl')['BRANCHING'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择产品线'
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
      category_id: {
        type: 'string',
        title: '会议大类',
        enum: this.cacheService.getNone('ddl')['CONFERENCES_CATEGORY'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择会议大类'
        },
      },
      type: {
        type: 'string',
        title: '类别',
        enum: this.cacheService.getNone('ddl')['CONFERENCES_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择类别'
        },
      },
      'subclass_id[]': {
        type: 'number',
        title: '会议类型',
        enum: [
          {
            value: 1,
            label: '学术会议',
            parent: 0,
            children: [
              {
                value: 8,
                label: '店员培训',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 9,
                label: '慢病管理',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 10,
                label: '慢病代教会',
                parent: 110000,
                isLeaf: true
              },              {
                value: 11,
                label: '患者教育会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 12,
                label: '代理商培训',
                parent: 110000,
                isLeaf: true
              }
            ]
          },
          {
            value: 1,
            label: '推广会议',
            parent: 0,
            children: [
              {
                value: 2,
                label: '国家级年会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 3,
                label: '省级年会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 4,
                label: '城市会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 5,
                label: '沙龙会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 6,
                label: '圆桌会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 1,
                label: '科室会',
                parent: 110000,
                isLeaf: true
              },
              {
                value: 7,
                label: '专家咨询会',
                parent: 110000,
                isLeaf: true
              }
            ]
          },
        ],
        ui: 'cascader',
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '责任人', index: 'user.name' },
    { title: '产品线', index: '' },
    { title: '省', index: '' },
    { title: '大区', index: '' },
    {
      title: '会议大类', index: 'category_text',
      // filter: {
      //   key: 'type',
      //   menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_TARGET_TYPE'], 'label', 'value'),
      //   multiple: false,
      // }
    },
    {
      title: '类别', index: 'type_text',
      // filter: {
      //   key: 'type',
      //   menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_TARGET_TYPE'], 'label', 'value'),
      //   multiple: false,
      // }
    },

    {
      title: '会议类型', index: 'subclass_text',
    },
    {
      title: '年度', index: 'year',
      // filter: {
      //   key: 'type',
      //   menus: transformSTColumnFilterMenu(this.yearOptions, 'label', 'value'),
      //   multiple: false,
      // }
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
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(AchieMeetingEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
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
        title: '会议指标',
        url: '/sales_behavior/conferences_target/import',
        tempUrl: '/sales_behavior/conferences_target/downloadTpl',
        tempParams: {},
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(AchieMeetingEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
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

}
