import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { MainDataCommerceStockLogComponent } from '../log/log.component';
import { MainDataCommerceStockEditComponent } from '../edit/edit.component';
import { format } from 'date-fns';
@Component({
  selector: 'app-commerce-stock-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class MainDataCommerceStockListComponent extends TableBasis implements OnInit {
  url: string = '/comp_invent/list_pc';
  exportUrl: string = '/comp_invent/export_list';
  // 日期时段
  dateRange: any
  is_show_last_inventory: boolean = true
  searchSchema: SFSchema = {
    properties: {
      delivery_company_id: {
        type: 'string',
        title: '商业公司ID',
        ui: { placeholder: '请输入商业公司ID' },
      },
      name: {
        type: 'string',
        title: '商业公司',
        ui: {
          placeholder: '请输入商业公司',
        }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        }
      },
      // 规格
      goods_type: {
        type: 'string',
        title: '规格',
        ui: {
          placeholder: '请输入规格',
        }
      },
      // 批号
      goods_batch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        }
      },
      level_id: {
        type: 'string',
        title: '商业等级',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE_LEVEL'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择商业等级'
        },
      },
      upstream_name: {
        type: 'string',
        title: '上游商业',
        ui: { placeholder: '请输入上游商业' },
      },
      'dept_business_ids[]': {
        type: 'string',
        title: '部门',
        ui: {
          widget: 'fs-tree-select',
          allowClear: true,
          multiple: true,
          placeholder: '请选择部门',
          defaultExpandAll: true,
          checkable: true,
          dropdownStyle: { 'max-height': '60vh' },
          asyncData: () => {
            return this._businessGroup.getTreeOptions();
          }
        }
      },
      gather_time_from: {
        type: 'string',
        title: '库存采集日期',
        ui: {
          widget: 'date',
          end: 'gather_time_to',
          format: 'YYYY-MM-DD'
        },
      },
      gather_time_to: {
        type: 'string',
        title: '库存采集日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD'
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '商业公司名称', index: 'delivery_company_name' },
    { title: '产品名称', index: 'goods_name' },
    { title: '产品规格', index: 'type' },
    { title: '所属部门', render: 'dept_business' },
    { title: '商业等级', index: 'level_name' },
    { title: '上游商业', index: 'upstream_name' },
    { title: '90天日均销量', index: 'avg_and_zz_info.total_avg_sale_number' },
    { title: '库存周转天数', index: 'avg_and_zz_info.zz_day' },
    { title: '本月日均销量', index: 'avg_and_zz_info.avg_number_for_this_month' },
    { title: '库存日期', index: 'inventory_date', render: 'inventory_date' },
    { title: '库存采集时间', index: 'gather_time', render: 'gather_time' },
    { title: '批次', index: 'batch', render: 'batch' },
    { title: '实时库存', index: 'stock', render: 'stock' },
    { title: '库存交付时间', index: 'create_time', render: 'created_at' }
  ];

  constructor(
    private _injector: Injector,
    public _businessGroup: BusinessGroupService,) {
    super(_injector);
  }

  add(): void {
    this.modal.create(MainDataCommerceStockEditComponent, { i: { id: 0 }, parentInstance: this }, {
      size: 1000,
      modalOptions: {
        nzBodyStyle: {
          padding: '66px 0'
        }
      },
    }).subscribe(() => this.reload());
  }

  /** 查看日志 */
  viewLog(main, batch): void {
    this.modal.create(MainDataCommerceStockLogComponent, {
      record: {
        delivery_company_id: main.delivery_company_id,
        goods_id: main.goods_id,
        goods_batch: batch.goods_batch,
        delivery_company_name: main.delivery_company_name,
      }
    }, { size: 600 }).subscribe(() => this.reload());
  }
  //修改时间
  onChangeDate(value) {
    if (value.length > 0) {
      this.listQueryParams.inventory_date_from = format(value[0], 'YYYY-MM-DD')
      this.listQueryParams.inventory_date_to = format(value[1], 'YYYY-MM-DD')
      this.reload()
    } else {
      this.initDateRange()
      this.reload()
    }
  }
  //初始化时间
  initDateRange() {
    const currentDate = new Date();
    const startDate = format(new Date(currentDate.getTime() - 2 * 24 * 60 * 60 * 1000), 'YYYY-MM-DD');
    const endDate = format(new Date(), 'YYYY-MM-DD');
    this.listQueryParams.inventory_date_from = startDate
    this.listQueryParams.inventory_date_to = endDate
    this.dateRange = [startDate, endDate]
    this.listQueryParams.is_show_last_inventory = this.is_show_last_inventory ? 1 : 0
  }
  ngOnInit(): void {
    this.initDateRange()
  }
  isNewChange(value) {
    this.listQueryParams.is_show_last_inventory = value ? 1 : 0
    this.reload()
  }
  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._businessGroup.batchRemoveCommerceStock(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}

