import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { AchieService } from 'app/service/achie.service';
import { BasisTerminalQuantityEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-basis-terminal-quantity-list',
  templateUrl: './list.component.html',
})
export class BasisTerminalQuantityListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/batch_sale_record_config/list';

  searchSchema: SFSchema = {
    properties: {
      config_type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BATCH_SALE_RECORD_CONFIG_TYPE'],
        ui: {
          placeholder: '请选择类型',
          widget: 'select',
          allowClear: true,
        },
      },
      goods_class: {
        type: 'string',
        title: '品类名称',
        ui: { placeholder: '请输入品类名称' },
      },
      level_id: {
        type: 'string',
        title: '终端等级',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
        ui: {
          placeholder: '请选择终端等级',
          widget: 'select',
          allowClear: true,
        },
      },
      complete_condition: {
        type: 'string',
        title: '上量达成条件',
        enum: [
          { label: '全部满足', value: 1 },
          { label: '任一满足', value: 2 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择上量达成条件'
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '类型', index: 'config_type_name' },
    { title: '货品品类', index: 'goods_class_name' },
    { title: '终端等级', index: 'level_name' },
    { title: '月均销量增长率(%)', index: 'add_rate' },
    { title: '月均销量增长值', index: 'add_value' },
    { title: '上量达成条件', index: 'complete_condition_name' },
    { title: '备注', index: 'memo' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['goods.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisTerminalQuantityEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: () => `<span class="red">删除</span>`,
          iif: item => item._auth.delete,
          pop: {
            title: '确定要删除吗？',
          },
          click: (record) => {
            this._achieService.batchSaleRecordConfigRemove([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _achieService: AchieService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BasisTerminalQuantityEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.batchSaleRecordConfigRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
