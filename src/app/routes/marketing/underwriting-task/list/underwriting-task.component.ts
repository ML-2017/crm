import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingUnderwritingTaskEditComponent } from '../edit/edit.component';
import { SalereqService } from '../../../../service/salereq.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { MarketingUnderwritingTaskCancelComponent } from '../cancel/cancel.component';
@Component({
  selector: 'app-marketing-underwriting-task',
  templateUrl: './underwriting-task.component.html',
})
export class MarketingUnderwritingTaskComponent extends TableBasis implements OnInit {
  url: string = '/goods/stock-allocation/list';
  searchSchema: SFSchema = {
    properties: {
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['STOCK_ALLOCATION.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择类型',
        }
      },
      storehouse_name: {
        type: 'string',
        title: '仓库名称',
        ui: {
          placeholder: '请输入仓库名称',
        },
      },
      material_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      material_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        },
      },
      batch_no: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: this.cacheService.getNone('ddl')['STOCK_ALLOCATION.STATUS'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择状态',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
      click: (record: STData) => {
        this.router.navigate(['/marketing/underwriting-task', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '类型',
      index: 'type_name',
      filter: {
        key: 'type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['STOCK_ALLOCATION.TYPE'], 'label', 'value'),
      },
    },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '仓库编码', index: 'storehouse.ncc.code' },
    { title: '仓库名称', index: 'storehouse.name' },
    { title: '存货编码', index: 'material.ncc.code' },
    { title: '存货名称', index: 'material.name' },
    { title: '规格型号', index: 'material.type' },
    { title: '批号', index: 'batch_no' },
    { title: '生产日期', index: 'produced_at', },
    { title: '失效日期', index: 'validated_at' },
    {
      title: '状态', index: 'status',
      type: 'tag',
      tag: {
        1: { text: '进行中', color: 'green' },
        2: { text: '任务完成', color: 'black' },
        3: { text: '任务停止', color: 'red' },
      },
      filter: {
        key: 'status',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['STOCK_ALLOCATION.STATUS'], 'label', 'value'),
      },
    },
    { title: '创建人', render: 'creator' },
    { title: '创建日期', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      acl: {
        ability: ['stock-allocation.change-status']
      },
      buttons: [
        {
          iif: (item) => item._auth.can_stop,
          text: '取消',
          click: (record) => {
            this.modal
              .createStatic(MarketingUnderwritingTaskCancelComponent, { record: record, i: { status: 3 } }, { size: 'md' })
              .subscribe(() => this.st.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _salereqService: SalereqService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'underwritingTaskReq') {
        this.st.reload();
      }
    });
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(MarketingUnderwritingTaskEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removeStockAllocation(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
