import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { AchieTerminalDevEditComponent } from '../edit/edit.component';
import { AchieTerminalDevEditPersonComponent } from '../edit-person/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { year } from '../../../../utils/utils-function';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { AchieTerminalDevEditPlanComponent } from '../edit-plan/edit.component';

@Component({
  selector: 'app-achie-terminal-dev-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class AchieTerminalDevListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/terminal_target/list';
  exportUrl: string = '/sales_behavior/terminal_target/import';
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
        title: '产品名称',
        ui: { placeholder: '请填写产品名称' },
      },
      type: {
        type: 'string',
        title: '属性',
        enum: this.cacheService.getNone('ddl')['TERMINAL_TARGET_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属性'
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '责任人', index: 'user.name' },
    { title: '部门', index: 'user.dept_name' },
    { title: '产品信息', index: 'goods_class', render: "goods_class" },
    {
      title: '属性', index: 'type_text',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TERMINAL_TARGET_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '年度', index: 'year',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.yearOptions, 'label', 'value'),
        multiple: false,
      }
    },
    { title: '1月', index: 'month_1' },
    { title: '2月', index: 'month_2' },
    { title: '3月', index: 'month_3' },
    { title: '4月', index: 'month_4' },
    { title: '5月', index: 'month_5' },
    { title: '6月', index: 'month_6' },
    { title: '7月', index: 'month_7' },
    { title: '8月', index: 'month_8' },
    { title: '9月', index: 'month_9' },
    { title: '10月', index: 'month_10' },
    { title: '11月', index: 'month_11' },
    { title: '12月', index: 'month_12' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(AchieTerminalDevEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.can_add_plan,
          text: '终端开发计划',
          click: (record) => {
            this.modal.create(AchieTerminalDevEditPlanComponent, { i: { id: 0 }, record }, { size: 'md' }).subscribe(() => this.reload());
          },
        }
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
        title: '终端开发指标',
        url: '/sales_behavior/terminal_target/import',
        tempUrl: '/sales_behavior/terminal_target/downloadTpl',
        tempParams: {},
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(AchieTerminalDevEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.removeTargetTerminalDev(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**修改责任人 */
  editPerson(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(AchieTerminalDevEditPersonComponent, { i: { id: 0 }, ids: ids }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

}
