import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { deepGet } from '../../../../utils/utils-function';
import { sumBy } from 'lodash';
import { SettlementApplyAccountAdjustPromotionalPricesComponent } from '../adjust-promotional-prices/adjust-promotional-prices.component';
import { SettlementApplyService } from '../../../../service/settlement.service';
@Component({
  selector: 'app-settlement-account-flow',
  templateUrl: './flow.component.html',
  styles: [`
    .box-padding {
       padding:0 15px;
    }
  `]
})
export class SettlementAccountFlowComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '';
  record: any
  flowData: any[] = [];
  generateCode: string;
  searchSchema: SFSchema = { properties: {} };

  columns: STColumn[] = [
    { title: '配送商业', render: 'company' },
    { title: '终端名称', render: 'terminal' },
    { title: '终端性质', index: 'property_name' },
    { title: '省市区', render: 'region' },
    { title: '货品名称', render: 'goods' },
    { title: '货品规格', index: 'goods.type' },
    { title: '销售日期', index: 'delivery_date' },
    { title: '批号', index: 'goods_package' },
    { title: '流向数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '备案表', render: 'sale_record' },
    { title: '推广人', render: 'promoter' },
    { title: '协议表', render: 'agreement' },
    { title: '已结数量', index: 'settled_qty', key: 'settled_qty', statistical: { type: 'sum', currency: false } },
    { title: '预占数量', index: 'settling_qty', key: 'settling_qty', statistical: { type: 'sum', currency: false } },
    { title: '未结数量', index: 'unsettled_qty', key: 'unsettled_qty', statistical: { type: 'sum', currency: false } },
    { title: '已回款数量', index: 'hk_qty', key: 'hk_qty', statistical: { type: 'sum', currency: false } },
    { title: '可结数量', index: 'settlement_qty', key: 'settlement_qty', statistical: { type: 'sum', currency: false } },
    { title: '本次JS数量', render: 'js_qty', index: 'js_qty', key: 'js_qty', statistical: { type: 'sum', currency: false } },
    { title: '商业采购价', index: 'delivery_cg_price' },
    { title: '推广供价', index: 'sale_record_dtl.price_1' },
    { title: '预计JS金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    {
      title: '操作',
      width: '100px',
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          text: '调整推广供价',
          click: (record) => {
            this.modal.create(SettlementApplyAccountAdjustPromotionalPricesComponent, { i: { id: 0 }, record }, { size: 'md' }).subscribe((res) => {
              if (res && res.price_1 !== record.sale_record_dtl.price_1) {
                const idx = record.idx;
                const priceDifference = record.delivery_cg_price - res.price_1 || 0;
                const jsQty = record.js_qty || 0;
                const fhdItaxRate = record.fhd_itaxrate || 0;

                this.flowData[idx].sale_record_dtl.price_1 = res.price_1;
                this.flowData[idx].amount = Math.round(priceDifference * (jsQty * (1 - fhdItaxRate / 100)) * 100) / 100;
                this.flowData[idx].unrate_amount = Math.round(priceDifference * jsQty * 100) / 100;
                this.flowData[idx].sale_record_dtl.sale_record_id = res.sale_record_id;
                this.flowData[idx].sale_record_dtl.id = res.id;
                this.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private msg: NzMessageService,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.generateSettlementCode();
  }

  /**生成结算流程码 */
  generateSettlementCode(): void {
    this._settlementApplyService.generateSettlementCode().subscribe((res) => {
      if (res.code === 0) {
        this.generateCode = res.data.code;
      }
    });
  }

  /** 计算合计 */
  calculateTotal(): any {
    return {
      js_qty_total: parseFloat(sumBy(this.flowData, (item) => !!item.js_qty ? parseFloat(item.js_qty) : 0).toFixed(2)),
      amount_total: parseFloat(sumBy(this.flowData, (item) => !!item.amount ? parseFloat(item.amount) : 0).toFixed(2)),
      unrate_amount_total: parseFloat(sumBy(this.flowData, (item) => !!item.unrate_amount ? parseFloat(item.unrate_amount) : 0).toFixed(2))
    };
  }

  /**获取本次JS数量大于0 的数据*/
  getJsQtyData(): any[] {
    return this.flowData.filter((item) => !!item.js_qty && parseFloat(item.js_qty) > 0);
  }

  /**
   * 关联协议
   */
  associateAgreement(): void { }

  /**
   * 编辑本次JS数量
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editChange(value, item, instance, idx): void {
    console.log(value, item.settlement_qty);
    if (value > item.settlement_qty) {
      this.msg.error('本次JS数量不能大于' + item.settlement_qty);
      this.flowData[idx].js_qty = item.settlement_qty;
      this.reload()
      instance.loading = false;
      return;
    }
    let amount = Math.round((item.delivery_cg_price - deepGet(item, 'sale_record_dtl.price_1') || 0) * (value * (1 - item.fhd_itaxrate / 100)) * 100) / 100;
    let unrate_amount = Math.round((item.delivery_cg_price - deepGet(item, 'sale_record_dtl.price_1') || 0) * value * 100) / 100;
    this.flowData[idx].js_qty = value;
    this.flowData[idx].amount = amount;
    this.flowData[idx].unrate_amount = unrate_amount;
    this.reload()
    instance.loading = false;
  }
}
