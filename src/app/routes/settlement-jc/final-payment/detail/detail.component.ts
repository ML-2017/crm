import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { SettlementFinalPaymentEditComponent } from '../detail-edit/edit.component';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
@Component({
  selector: 'app-settlement-jc-final-payment-detail',
  templateUrl: './detail.component.html',
})
export class SettlementApplyJcFinalPaymentDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '类型', index: 'type_text', },
    {
      title: 'JS单号', index: 'settlement_id',
      type: 'link',
      click: (record) => {
        this.router.navigate(['/settlement-jc/apply', record.settlement_id], { queryParams: this.exportParams });
        this.nzmodal.close();
      }
    },
    { title: '费用形式', render: 'fy_type' },
    { title: '日期', index: 'created_at' },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '部门名称', index: 'dept', render: 'dept' },
    { title: '状态', index: 'is_flow_finish', render: 'is_flow_finish' },
    { title: '交易金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'memo' },
    {
      title: '操作',
      width: '60px',
      fixed: 'right',
      acl: {
        ability: ['payment.dh']
      },
      buttons: [
        {
          acl: {
            ability: ['centralized_procurement_settlement.rest_log.edit']
          },
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal
              .createStatic(SettlementFinalPaymentEditComponent, { record, mainData: this.record }, { size: 1200 })
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['centralized_procurement_settlement.rest_log.destroy']
          },
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          iif: item => item._auth.delete,
          click: record => {
            this._settlementJcService.removeRestLog([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        }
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
    this.url = `/centralized_procurement/settlement/rest_log/list?promoter_id=${this.record.promoter_id}&sys_company_id=${this.record.sys_company.id}&dept_id=${this.record.dept_id}`
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementFinalPaymentEditComponent, { i: { id: 0 }, mainData: this.record, }, { size: 'md' })
      .subscribe(() => this.reload());
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementJcService.removeRestLog(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**关闭 */
  close() {
    this.nzmodal.close(true);
  }
}
