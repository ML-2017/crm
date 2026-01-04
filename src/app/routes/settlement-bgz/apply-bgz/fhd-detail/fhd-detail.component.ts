import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SettlementApplyBgzCreateFhdDetailComponent } from '../create-fhd-detail/create-fhd-detail.component';
import { SettlementApplyBgzEditFhdDetailComponent } from '../edit-fhd-detail/edit-fhd-detail.component';
import { SettlementBgzApplyBgzCreateChargebackDetailComponent } from '../create-chargeback-detail/create-chargeback-detail.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-settlement-apply-bgz-fhd-detail',
  templateUrl: './fhd-detail.component.html',
})
export class SettlementApplyBgzFhdDetailComponent extends TableBasis implements OnInit {
  url: string = '/deposit/deliver_detail/list';
  exportUrl: string = '/deposit/deliver_detail/export';
  /** 主单传过来的数据 */
  record: any = {};

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      }
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: 'autoid', index: 'autoid' },
    { title: '发货日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'deliver_goods_time', renderTitle: 'fh_date' },
    { title: 'ERP发货单号', index: 'uf_dl_code' },
    {
      title: '手写单号', index: 'write_order_code', filter: { type: 'keyword', key: 'write_order_code' }, type: 'link',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.write_order_code]);
      }
    },
    {
      title: 'JS标准', index: 'js_price_type_name',
      filter: {
        key: 'js_price_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQUEST.JS_PRICE_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '经办人', index: 'cstname', render: 'cst' },
    { title: '业务员', index: 'cpersonname', render: 'cperson', filter: { type: 'keyword', key: 'cpersonname' } },
    { title: '销售区域', index: 'province' },
    { title: '配送公司', index: 'send_company_name', render: 'company', filter: { type: 'keyword', key: 'send_company_name' } },
    { title: '货品名称', index: 'goods_name', render: 'goods', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '货品规格', index: 'goods_type' },
    { title: '批号', index: 'goods_no', filter: { type: 'keyword', key: 'goods_no' } },
    { title: '数量', index: 'deliver_goods_iquantity', key: 'deliver_goods_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '报价', index: 'iquotedprice' },
    { title: '税率', index: 'itaxrate' },
    { title: '附加税', index: 'extra_tax' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '结算价税', index: 'js_isum', key: 'js_isum', statistical: { type: 'sum', currency: false } },
    { title: '折扣额', index: 'idiscount' },
    { title: '正品数量', index: 'real_iquantity', key: 'real_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '赠品数量', index: 'send_iquantity', key: 'send_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '回款金额', index: 'hx_money', key: 'hx_money', statistical: { type: 'sum', currency: false } },
    { title: '正品结算数量', index: 'real_js_iquantity', key: 'real_js_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '赠品结算数量', index: 'send_js_iquantity', key: 'send_js_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '正品结算单价', index: 'real_goods_price' },
    { title: '赠品结算单价', index: 'send_goods_price' },
    { title: '结算金额', index: 'js_money', key: 'js_money', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '结算差额', index: 'js_diff_money', key: 'js_diff_money', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '税额', index: 'itax', key: 'itax', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '结算费用', index: 'js_fee', key: 'js_fee', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '结算分值', index: 'js_score', key: 'js_score', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '预留票折', index: 'reserve_ticket_discount', key: 'reserve_ticket_discount', statistical: { type: 'sum', currency: false }, width: '72px' },
    { title: '预留票折税额', index: 'reserve_tax_amount', key: 'reserve_tax_amount', statistical: { type: 'sum', currency: false }, width: '100px' },
    {
      title: '操作',
      width: '46px',
      fixed: 'right',
      className: 'text-center',
      buttons: [
        {
          text: '编辑',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(SettlementApplyBgzEditFhdDetailComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyBgzService: SettlementApplyBgzService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.countFiexdW(this.columns);
    // 结算费用[js_fee<0]的记录标记红色
    this.STConfig.rowClassName = (record: STData, index) => {
      return index % 2 == 0 ? parseFloat(record.js_fee) <= 0 ? 'red' : '' : parseFloat(record.js_fee) <= 0 ? 'red even' : 'even';
    }
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementApplyBgzCreateFhdDetailComponent, { i: {}, settementId: this.record.id }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 退单 */
  chargeback(): void {
    this.modal
      .createStatic(SettlementBgzApplyBgzCreateChargebackDetailComponent, { i: {}, main: this.record }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.dtlRemove(this.deepGet(this, 'record.id'), ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  allRemove(): void {
    this._settlementApplyBgzService.dtlAllRemove(this.deepGet(this, 'record.id')).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 更新预留票折 */
  updateReserve(): void {
    //执行后需要提示执行成功
    this._settlementApplyBgzService.updateReserve(this.record.id).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
