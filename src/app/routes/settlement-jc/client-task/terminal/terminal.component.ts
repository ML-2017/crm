import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { SettlementApplyJcClientTaskTerminalEditComponent } from '../terminal-edit/edit.component';
import { SettlementApplyJcClientTaskEditBatchComponent } from '../edit-batch/edit-batch.component';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
@Component({
  selector: 'app-settlement-jc-client-task-terminal',
  templateUrl: './terminal.component.html',
})
export class SettlementApplyJcClientTaskTerminalComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  mainData: any
  searchSchema: SFSchema = {
    properties: {
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: '行号', index: 'id' },
    { title: '医院名称', index: 'hospital', render: 'hospital' },
    { title: '省/市/区/县', index: 'province_name', render: 'province_name' },
    { title: '医院等级', index: 'hospital.level_id_text', },
    { title: '效期', index: 'effective_month', render: 'effective_month' },
    { title: '保证金(元)', index: 'bond', key: 'bond', statistical: { type: 'sum', currency: false } },
    { title: '基础销量(盒)', index: 'basis_sales_volume', key: 'basis_sales_volume', statistical: { type: 'sum', currency: false } },
    { title: '推广增量(盒)', index: 'promotion_sales_volume', key: 'promotion_sales_volume', statistical: { type: 'sum', currency: false } },
    { title: '合计任务量(盒)', index: 'sales_total', key: 'sales_total', statistical: { type: 'sum', currency: false } },
    { title: '未达量JS系数', index: 'rat' },
    { title: '第1个月', index: 'month_1', key: 'month_1', statistical: { type: 'sum', currency: false } },
    { title: '第2个月', index: 'month_2', key: 'month_2', statistical: { type: 'sum', currency: false } },
    { title: '第3个月', index: 'month_3', key: 'month_3', statistical: { type: 'sum', currency: false } },
    { title: '第4个月', index: 'month_4', key: 'month_4', statistical: { type: 'sum', currency: false } },
    { title: '第5个月', index: 'month_5', key: 'month_5', statistical: { type: 'sum', currency: false } },
    { title: '第6个月', index: 'month_6', key: 'month_6', statistical: { type: 'sum', currency: false } },
    { title: '第7个月', index: 'month_7', key: 'month_7', statistical: { type: 'sum', currency: false } },
    { title: '第8个月', index: 'month_8', key: 'month_8', statistical: { type: 'sum', currency: false } },
    { title: '第9个月', index: 'month_9', key: 'month_9', statistical: { type: 'sum', currency: false } },
    { title: '第10个月', index: 'month_10', key: 'month_10', statistical: { type: 'sum', currency: false } },
    { title: '第11个月', index: 'month_11', key: 'month_11', statistical: { type: 'sum', currency: false } },
    { title: '第12个月', index: 'month_12', key: 'month_12', statistical: { type: 'sum', currency: false } },
    { title: '台账ID', index: 'task_terminal_ledger_id' },
    {
      title: '操作',
      width: '60px',
      fixed: 'right',
      acl: {
        ability: ['payment.dh']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal
              .createStatic(SettlementApplyJcClientTaskTerminalEditComponent, { record, mainData: this.record, mMainData: this.mainData }, { size: 1200 })
              .subscribe(() => this.reload());
          },
        },
        {
          text: '转移',
          iif: (item) => item._auth.transfer,
          click: (record) => {
            this.modal
              .createStatic(SettlementApplyJcClientTaskTerminalEditComponent, { record, mainData: this.record, mMainData: this.mainData, isTransfer: true }, { size: 1200 })
              .subscribe(() => this.reload());
          },
        },
        {
          text: () => `<span class="red">废除</span>`,
          pop: {
            title: '确定要废除吗？',
          },
          iif: (item) => item._auth.abandon,
          click: record => {
            this._settlementJcService.task_terminalAbandon(record.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
        {
          text: '激活',
          pop: {
            title: '确定要激活吗？',
          },
          iif: (item) => item._auth.activate,
          click: record => {
            this._settlementJcService.task_terminalActivate(record.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
      ]
    }
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/centralized_procurement/task_terminal/list?task_goods_id=${this.record.id}`
  }

  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '终端信息',
        fileName: '终端信息导入模板.xlsx',
        url: '/centralized_procurement/task_terminal/import',
        tempUrl: '/centralized_procurement/task_terminal/import_tpl',
        showResult: true,
        uploadParams: {
          task_goods_id: this.record.id
        },
        resultParams: {
          successTitle: '终端信息导入成功',
          failTitle: '终端信息导入失败',
          downloadTitle: '失败终端信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementApplyJcClientTaskTerminalEditComponent, { i: { id: 0 }, mainData: this.record, mMainData: this.mainData }, { size: 1200 })
      .subscribe(() => this.reload());
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementJcService.removeTaskTerminal(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**关闭 */
  close() {
    this.nzmodal.close(true);
  }

  /**批量修改未达量系数 */
  batchEdit(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SettlementApplyJcClientTaskEditBatchComponent, { i: { ids: ids, task_goods_id: this.record.id } }, { size: 500 })
      .subscribe(() => this.reload());
  }
}
