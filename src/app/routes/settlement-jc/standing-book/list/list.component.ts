import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { SettlementApplyJcStandingBookDetailComponent } from '../detail/detail.component';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-settlement-jc-standing-book',
  templateUrl: './list.component.html',
})
export class SettlementApplyJcStandingBookListComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/ledger/list';
  exportUrl: string = '/centralized_procurement/ledger/export';
  exportUrlDtl: string = '/centralized_procurement/ledger/task_terminal_list_export';
  exportDtlParams: any = {};
  taskTerminalUrl: string = '';
  taskTerminalData: []
  radioValue = '2';
  selectId: number = null;
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: { placeholder: '请填写推广人ID' },
      },
      promoter_name: {
        type: 'string',
        title: '推广人名称',
        ui: { placeholder: '请填写推广人名称' },
      },
      goods_class_name: {
        type: 'string',
        title: '品类',
        ui: { placeholder: '请填写品类名称' },
      },
      effective_date: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date' },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'radio' },
    {
      title: 'ID',
      index: 'id',
      width: '60px',
      fixed: 'left',
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '区域经理', render: 'creator',
    },
    {
      title: '推广人', render: 'promoter',
    },
    {
      title: '效期', render: 'validated_month',
    },
    {
      title: '品类', render: 'goods_class',
    },
    {
      title: '总基量（片）', index: 'basis_sales_volume_total',
    },
    {
      title: '基量内已结（片）', index: 'bquantity_inum',
    },
    {
      title: '基量外已结（片）', index: 'bquantity_onum',
    },
    {
      title: '总任务量（片）', index: 'task_total',
    },
    {
      title: '共结数量（片）', index: 'bquantity_num',
    },
    {
      title: '任务完成率', render: 'completion_rate_'
    },
  ];
  taskColumns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      width: '60px',
      fixed: 'left',
    },
    {
      title: '货品', render: 'goods',
    },
    {
      title: '规格', index: 'goods.type',
    },
    {
      title: '医院名称', render: 'hospital',
    },
    {
      title: '医院等级', index: 'hospital.level_id_text',
    },
    {
      title: '省/市/区县', render: 'province',
    },
    {
      title: '基础销量(片)', index: 'basis_sales_volume',
      key: 'basis_sales_volume',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '基量内已结(片)', index: 'bquantity_inum',
      key: 'bquantity_inum',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '基量外已结(片)', index: 'bquantity_onum',
      key: 'bquantity_onum',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '任务量(片)', index: 'task_total',
      key: 'task_total',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '共结数量(片)', index: 'bquantity_num',
      key: 'bquantity_num',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '任务完成率', render: 'completion_rate',
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-nowrap',
      buttons: [
        {
          text: '明细',
          click: (record) => {
            this.modal.create(SettlementApplyJcStandingBookDetailComponent, { record }, { size: 800 }).subscribe(() => this.reload());
          }
        },
      ],
    },
  ];
  taskColumns2: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      width: '60px',
      fixed: 'left',
    },
    {
      title: '货品', render: 'goods',
    },
    {
      title: '规格', index: 'goods.type',
    },
    {
      title: '医院名称', render: 'hospital',
    },
    {
      title: '医院等级', index: 'hospital.level_id_text',
    },
    {
      title: '省/市/区县', render: 'province',
    },
    {
      title: '基础销量(盒)', index: 'basis_sales_volume_whole',
      key: 'basis_sales_volume_whole',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '基量内已结(盒)', index: 'bquantity_inum_whole',
      key: 'bquantity_inum_whole',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '基量外已结(盒)', index: 'bquantity_onum_whole',
      key: 'bquantity_onum_whole',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '任务量(盒)', index: 'task_total_whole',
      key: 'task_total_whole',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '共结数量(盒)', index: 'bquantity_num_whole',
      key: 'bquantity_num_whole',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '任务完成率', render: 'completion_rate',
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-nowrap',
      buttons: [
        {
          text: '明细',
          click: (record) => {
            this.modal.create(SettlementApplyJcStandingBookDetailComponent, { record }, { size: 800 }).subscribe(() => this.reload());
          }
        },
      ],
    },
  ];
  constructor(
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,
    private message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.ps = 5
  }

  checkboxChangeOne(event): void {
    console.log('event', event)
    let timestamp = new Date().getTime()
    setTimeout(() => {
      if (event.type == 'loaded' && event.loaded.length > 0) {
        this.exportDtlParams = { ledger_id: event.loaded[0].id };
        this.taskTerminalUrl = `/centralized_procurement/ledger/task_terminal_list?ledger_id=${event.loaded[0].id}&timestamp=${timestamp}`;
        this.selectId = event.loaded[0].id;
      }
      if (event.type == 'loaded' && event.loaded.length <= 0) {
        this.exportDtlParams = { ledger_id: 99999 };
        this.taskTerminalUrl = `/centralized_procurement/ledger/task_terminal_list?ledger_id=99999&timestamp=${timestamp}`;
      }
      if (event.type == 'radio' && event.radio) {
        this.exportDtlParams = { ledger_id: event.radio.id };
        this.taskTerminalUrl = `/centralized_procurement/ledger/task_terminal_list?ledger_id=${event.radio.id}&timestamp=${timestamp}`;
        this.selectId = event.radio.id;
      }
    }, 100);
  }

  /**
 * 响应数据预处理钩子
 * @param {STData} 表格数据
 * @returns {STData}
 */
  resprocessCallback(data: STData[]): STData[] {
    return data.map((i, index) => {
      i.checked = index === 0;
      return i;
    });
  }

  /**
   * 重计
   */
  reCalculate() {
    this._settlementJcService.reCalculateStandingBook(this.selectId).subscribe((res) => {
      if (res.code === 0) {
        this.message.success(res.msg);
        this.reload();
      }
    });
  }
}
