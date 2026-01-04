import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';
import { MarketingSalereqFhdBatchSelectComponent } from '../fhd-batch-select/fhd-batch-select.component';
import { addDtlHistoryBatchsForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-marketing-salereq-dispatch-list',
  templateUrl: './dispatch-list.component.html',
})
export class MarketingSalereqDispatchListComponent extends TableBasis
  implements OnInit {
  url: string = '/sale_request/dtl/list';
  sale_request_id: number;
  sale_request_type: number;
  columns: STColumn[] = [
    { title: '细单ID', index: 'id' },
    { title: 'ERP审批节点日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'sale_request._flow.approval_time' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '申请发货数量', index: 'quantity' },
    { title: '发货数量', index: 'fh_quantity' },
    {
      title: '操作',
      width: '120px',
      className: 'text-center',
      buttons: [
        {
          text: '选择批号',
          click: record => {
            this.modal
              .create(
                MarketingSalereqFhdBatchSelectComponent,
                {
                  record,
                  sale_request_type: this.sale_request_type,
                },
                { size: 1366 },
              )
              .subscribe((res) => {
                this.st._data.forEach((item, idx) => {
                  if (item.id === record.id) {
                    this.st.setRow(idx, { fh_quantity: res.quantity, alias_flow_records: res.alias_flow_records });
                  }
                });
              });
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    public salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.page.show = false;
    this.listQueryParams = {
      sale_request_id: this.sale_request_id,
    };
  }

  /**
 * 明细响应数据预处理函数钩子
 * @param {STData[]} data
 * @returns {STData[]}
 */
  resprocessCallback(data: STData[]): STData[] {
    data.forEach(element => {
      element.fh_quantity = 0  // 发货数量默认0
    });
    return data
  }

  /**
  * 计算申请发货数量列总和
  * @returns {number}
  */
  get countQuantityTotal(): any {
    const quantitys: number[] = this.st._data
      .map(v => v.quantity)
      .filter(v => !!v);
    if (quantitys.length > 0) {
      return quantitys.reduce((prev, curr) => prev + curr);
    }
    return 0
  }

  /**
   * 计算发货数量列总和
   * @returns {number}
   */
  get countFhQuantityTotal(): any {
    const fh_quantitys: number[] = this.st._data
      .map(v => v.fh_quantity)
      .filter(v => !!v);
    if (fh_quantitys.length > 0) {
      return fh_quantitys.reduce((prev, curr) => prev + curr);
    }
    return 0
  }

  save(): void {
    const params: addDtlHistoryBatchsForm = {
      sale_request_id: this.sale_request_id,
      sale_request_dtls: this.st._data
        .filter(v => v.quantity)
        .map(m => ({
          sale_request_dtl_id: m.id,
          alias_flow_records: m.alias_flow_records
        }))
    };
    this.salereqService.addDtlHistoryBatchs(params).subscribe(res => {
      if (res.code === 0) {
        this._modal.close(true);
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
