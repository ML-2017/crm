import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { AchieTargetTerminalEditComponent } from '../edit/edit.component';
import { AchieService } from '../../../../service/achie.service';
import { AchieTargetTerminalFlowStatisticsComponent } from '../flow-statistics/flow-statistics.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { ACLService } from '@delon/acl';

@Component({
  selector: 'app-achie-target-terminal-list',
  templateUrl: './list.component.html',
})
export class AchieTargetTerminalListComponent extends TableBasis implements OnInit {
  url: string = `/sales_behavior/terminal_relation/list`;
  searchSchema: SFSchema = {
    properties: {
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
      user_name: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理'
        },
      },
      sales_reps: {
        type: 'string',
        title: '销售代表',
        ui: {
          placeholder: '请输入销售代表'
        },
      },
      uf_operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员'
        },
      },
      goods_name: {
        type: 'string',
        title: '产品名称',
        ui: {
          placeholder: '请输入产品名称'
        },
      },
      goods_type: {
        type: 'string',
        title: '产品规格',
        ui: {
          placeholder: '请输入产品规格'
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称'
        },
      },
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          placeholder: '请选择年度',
          mode: 'year',
          format: 'YYYY',
        },
      },
      is_flow: {
        type: 'string',
        title: '是否已进货',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择是否已进货',
          allowClear: true,
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '年度', index: 'year' },
    { title: '省区', index: 'province.name' },
    { title: '部门', index: 'dept.name' },
    { title: '区域经理', index: 'user.name' },
    { title: '销售代表', index: 'sales_reps' },
    { title: '业务员(推广人)', index: 'customer.name', render: 'customer' },
    { title: '产品', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '终端名称', index: 'terminal.name', render: 'terminal' },
    { title: '终端大类', index: 'terminal.type_name' },
    { title: '终端小类', index: 'terminal.category_name' },
    { title: '终端性质', index: 'terminal.property_name' },
    { title: '终端等级', index: 'terminal.level_name' },
    { title: '终端省份', index: 'terminal.province_name' },
    { title: '城市', index: 'terminal.city_name' },
    { title: '区县', index: 'terminal.district_name' },
    { title: '是否已进货', index: 'is_flow' },
    { title: '年销量', index: 'sales_num' },
    { title: '最新进货日期', index: 'sale_date' },
    {
      title: '操作',
      fixed: 'right',
      width: '0',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '流向统计',
          click: (record) => {
            this.modal.create(AchieTargetTerminalFlowStatisticsComponent, { record }, { size: 'lg' }).subscribe();
          }
        },
        {
          text: '编辑',
          iif: (record) => this.deepGet(record, '_auth.edit'),
          click: (record) => {
            this.modal.create(AchieTargetTerminalEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public achieService: AchieService,
    private _aclService: ACLService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 批量导入 */
  batchImport(): void {
    this.modal.createStatic(ImportFileComponent, {
      title: '批量导入',
      tempUrl: '/sales_behavior/terminal_relation/downloadTpl',
      fileName: '目标终端导入模板.xlsx',
      url: '/sales_behavior/terminal_relation/import',
      uploadParams: {},
      showResult: true,
      resultParams: {
        successTitle: '目标终端导入成功',
        failTitle: '目标终端导入失败',
        downloadTitle: '失败目标终端',
        url: '/sales_behavior/terminal_relation/export/',
      },
    }, { size: 'sm' }).subscribe(() => this.reload());
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(AchieTargetTerminalEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.achieService.removeTargetTerminal(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
