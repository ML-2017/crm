import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { format } from 'date-fns';
import { MainDataService } from '../../../../service/main-data.service';

@Component({
  selector: 'app-commerce-stock-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class ReportCommerceStockListComponent extends TableBasis implements OnInit {
  url: string = '/comp_invent/inventory_report_list';
  exportUrl: string = '/comp_invent/export_inventory_report';
  isLoading: boolean = false;
  lastUpdateTime: string = null;
  searchSchema: SFSchema = {
    properties: {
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
      descr: {
        type: 'string',
        title: '库存状态描述',
        ui: {
          placeholder: '请输入库存状态描述',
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
    { title: '批次', index: 'batch', render: 'batch' },
    { title: '月份', index: 'month', render: 'month' },
    { title: '上月进货(数量)', index: 'last_incoming', render: 'lastIncoming', width: '60px', },
    { title: '上月销量(数量)', index: 'last_sales_volume', render: 'lastVolume', width: '60px', },
    { title: '本月初库存', index: 'this_inventory', render: 'currentInventory', width: '60px', },
    { title: '上月初库存', index: 'last_inventory', render: 'prevInentory', width: '60px', },
    { title: '前三月平均销量(数量)', index: 'average_sales_three_months', render: 'average', width: '60px', },
    { title: '库存预计周转天数(季度)', index: 'quarter_turnover_days', render: 'quarter', width: '60px', },
    { title: '库存预计周转天数(月度)', index: 'monthly_turnover_days', render: 'monthly', width: '60px', },
    { title: '库存状态描述', index: 'status', render: 'status' }
  ];

  constructor(
    private _injector: Injector,
    public _mainDataService: MainDataService,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.rowClassName = (row, index) => {
      if (row.children.some(m => m.status == 2)) {
        return index % 2 === 0 ? 'text-red' : 'even text-red';
      }
      return index % 2 === 0 ? '' : 'even';
    }
    this.getLastUpdateTime();
  }

  /** 生成报表 */
  generateReport(): void {
    this.isLoading = true;
    this._mainDataService.generateReport().subscribe((res) => {
      this.isLoading = false;
      if (res.code === 0) {
        this.getLastUpdateTime();
        this.reload();
      }
    });
  }

  getLastUpdateTime(): void {
    this._mainDataService.getLastUpdateTime().subscribe((res) => {
      if (res.code === 0) {
        this.lastUpdateTime = format(res.data, 'YYYY-MM-DD HH:mm:ss');
      }
    });
  }

  /** 表格条纹 */
  setTableStripe(array: any[], obj: any, i: number): string {
    if (array.length > 1) {
      if (i % 2 == 0) {
        return obj.status != 2 ? 'stripe-item even text-normal' : 'stripe-item even';
      } else {
        return obj.status != 2 ? 'stripe-item odd text-normal' : 'stripe-item odd';
      }
    }
    return obj.status != 2 ? 'stripe-item text-normal' : 'stripe-item';
  }
}
