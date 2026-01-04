import { Component, OnInit, Injector, HostBinding } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { ContentComponent } from '../../../../shared/components/select-table/content/content';
import { UFService } from '../../../../service/uf.service';

@Component({
  selector: 'app-marketing-invoice-jzpz-generate',
  templateUrl: './jzpz-generate.component.html',
})
export class MarketingInvoiceJzpzGenerateComponent extends TableBasis
  implements OnInit {
  columnsData: STData[] = [];
  params: any = {};
  rows: any
  fhd_id: number
  @HostBinding('class.salereq-batch-select')
  columns: STColumn[] = [
    { title: '流向ID', index: 'id' },
    { title: '配送公司', index: 'company_name' },
    { title: '配送日期', index: 'delivery_date' },
    { title: '终端名称', index: 'terminal_name' },
    { title: '货品ID', index: 'goods_id' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_type' },
    { title: '批号', index: 'goods_package' },
    { title: '流向数量', index: 'quantity' },
    { title: '备案ID', index: 'sale_record_dtl_id' },
    { title: '出票价', index: 'ticket_price' },
    { title: '备案扣率', index: 'discount_rate' },
    { title: '与客户JS价', index: 'deal_price' },
    { title: '票折金额', index: 'discount_amount' },
    {
      title: '操作', fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      buttons: [
        {
          text: item => {
            return item.sale_record_dtl_id ? `选择备案（${item.sale_record_dtl_id}）` : '选择备案';
          },
          click: (record) => {
            this.modal
              .createStatic(
                ContentComponent,
                {
                  url: `/sale_record/dtl/list-for-sale-request?sale_request_id=${record.sale_request_id}&goods_id=${record.goods_id}&drug_flow_formal_id=${record.id}`,
                  modalSize: 1200,
                  filterName: 'id',
                  isShowSearch: true,
                  tableColumn: [
                    { type: 'radio', title: '行号', index: 'id' },
                    { title: '备案ID', index: 'sale_record_id' },
                    {
                      title: '货品名称',
                      format: item => {
                        return `<span class="pr-xs gray-400">${item.goods_id}</span> <span>${item.goods_name}</span>`;
                      },
                    },
                    { title: '货品规格', index: 'goods_type' },
                    { title: '出票价', index: 'ticket_price' },
                    { title: '与客户JS价', index: 'deal_price' },
                    { title: '一级推广供价', index: 'price_1' },
                    { title: '二级推广供价', index: 'price_2' },
                  ],
                  beforeConfirm: (rows, instance) => {
                    if (rows.length > 0) {
                      this.columnsData.forEach(ele => {
                        if (ele.id === record.id) {
                          ele.sale_record_dtl_id = rows[0].id
                          ele.ticket_price = rows[0].ticket_price
                          ele.discount_rate = rows[0].discount_rate
                          ele.deal_price = rows[0].deal_price
                          ele.discount_amount = ((Number(rows[0].ticket_price) - Number(rows[0].deal_price)) * Number(record.quantity)).toFixed(2)
                        }
                      });
                      instance.destroyModalInstance();
                      this.reload();
                    } else {
                      this._modalService.info({
                        nzTitle: '提示',
                        nzContent: '<b>请至少选择一项数据</b>',
                        nzBodyStyle: {
                          padding: '20px',
                        },
                      });
                    }
                  },
                },
                {
                  size: 1200,
                  modalOptions: {
                    nzTitle: '请选择',
                    nzClassName: 'select-table-modal',
                  },
                },
              )
              .subscribe();
          }
        },
      ]
    },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    private _modalService: NzModalService,
    private _ufservice: UFService,
  ) {
    super(_injector);
  }
  ngOnInit(): void {
    this.STConfig.page.show = false;
    this.rows.forEach(ele => {
      ele.sale_record_dtl_id = null
      ele.ticket_price = null
      ele.discount_rate = null
      ele.deal_price = null
      ele.discount_amount = null
    });
    this.columnsData = this.rows
  }



  save(): void {
    for (const item of this.columnsData) {
      if (!item.sale_record_dtl_id) {
        this._modalService.info({
          nzTitle: '提示',
          nzContent: `<b>流向ID${item.id}未选择备案数据!</b>`,
          nzBodyStyle: {
            padding: '20px',
          },
        });
        return
      }
    }
    let drug_flows = []
    this.columnsData.forEach(ele => {
      drug_flows.push({
        drug_flow_formal_id: ele.id,
        sale_record_dtl_id: ele.sale_record_dtl_id
      })
    });
    let params = {
      drug_flows: drug_flows,
      fhd_id: this.fhd_id,
    };
    this._ufservice
      .fhdDrugFlowBorrowGenerate(params)
      .subscribe(res => {
        if (res.code === 0) {
          this._modal.close(true);
        }
      });
  }

  close() {
    this._modal.destroy();
  }
}
