import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-bgz-apply-bgz-create-chargeback-detail',
  templateUrl: './create-chargeback-detail.component.html',
})
export class SettlementBgzApplyBgzCreateChargebackDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单 */
  main: any;
  schema: SFSchema = {
    properties: {
      dtl_ids: { type: 'string', title: '已结明细表' },
    },
    required: ['dtl_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $dtl_ids: {
      widget: 'select-modal',
      config: <selectModal>{
        url: null,
        modalSize: 1200,
        scroll: {x: '3200px'},
        checkboxTagPath: 'id',
        filterName: 'id',
        searchSchema: {
          properties: {
            write_order_code: {
              type: 'string',
              title: '手写单号',
              ui: {placeholder: '销售申请单/客户简称/业务员'},
            },
            send_company_name: {
              type: 'string',
              title: '配送公司',
              ui: {placeholder: '销售申请单/客户简称/业务员'},
            },
            deliver_goods_time_from: {
              type: 'string',
              title: '起始日期',
              ui: {widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD'},
            },
            deliver_goods_time_to: {
              type: 'string',
              title: '截止日期',
              ui: {widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD'},
            }
          }
        },
        columns: [
          { type: 'checkbox', title: 'ID', index: 'id', fixed: 'left', width: '80px' },
          { title: 'autoid', index: 'autoid' },
          { title: '发货日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'deliver_goods_time' },
          { title: 'ERP发货单号', index: 'uf_dl_code' },
          { title: '手写单号', index: 'write_order_code' },
          { title: '经办人', index: 'cstname' },
          { title: '业务员', index: 'cpersonname' },
          { title: '销售区域', index: 'province' },
          { title: '配送公司', index: 'send_company_name' },
          { title: '货品名称', index: 'goods_name'},
          { title: '货品规格', index: 'goods_type' },
          { title: '批号', index: 'goods_no' },
          { title: '数量', index: 'deliver_goods_iquantity'},
          { title: '报价', index: 'iquotedprice' },
          { title: '税率', index: 'itaxrate' },
          { title: '附加税', index: 'extra_tax' },
          { title: '含税单价', index: 'itaxunitprice' },
          { title: '结算价税', index: 'js_isum' },
          { title: '折扣额', index: 'idiscount' },
          { title: '正品数量', index: 'real_iquantity' },
          { title: '赠品数量', index: 'send_iquantity' },
          { title: '回款金额', index: 'hx_money' },
          { title: '正品结算数量', index: 'real_js_iquantity' },
          { title: '赠品结算数量', index: 'send_js_iquantity' },
          { title: '正品结算单价', index: 'real_goods_price' },
          { title: '赠品结算单价', index: 'send_goods_price' },
          { title: '结算金额', index: 'js_money', width: '72px', fixed: 'right' },
          { title: '结算差额', index: 'js_diff_money', width: '72px', fixed: 'right' },
          { title: '税额', index: 'itax', width: '72px', fixed: 'right' },
          { title: '结算费用', index: 'js_fee', width: '72px', fixed: 'right' },
          { title: '结算分值', index: 'js_score', width: '72px' },
        ],
      }
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _modalService: NzModalService,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$dtl_ids.config.url = `/deposit/deliver_detail/list?dept_id=${this.main.dept_id}&refund=1`;
  }

  save(value: any) {
    value = Object.assign(value, {apply_id: this.main.id});
    this._settlementApplyBgzService.addByDtl(value).subscribe((res) => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
