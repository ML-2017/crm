import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { SalerecordDtl } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { merge } from 'lodash';
import { terminalConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-salerecord-price-adjustment',
  templateUrl: './price-adjustment.component.html',
})
export class MarketingSalerecordPriceAdjustmentComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  /** 主单数据 */
  masterRecord: any = {};
  /** 只读项 */
  readOnlys: string[] = [];
  fromItemKeys = ['sale_record_id'];
  //增加终端选择PX
  schema: SFSchema = {
    properties: {
      goods_id: { type: 'string', title: '货品', readOnly: true },
      industrys: { type: 'string', title: '终端', readOnly: true },
      price_1: { type: 'number', title: '1级推广供价', minimum: 1 },
      price_2: { type: 'number', title: '2级推广供价', minimum: 1 },
      price_3: { type: 'number', title: '3级推广供价', minimum: 1 },
      price_4: { type: 'number', title: '4级推广供价', minimum: 1 },
      price_5: { type: 'number', title: '5级推广供价', minimum: 1 },
      bid_price: { type: 'number', title: '中标价', minimum: 0 },
      delivery_rate: { type: 'number', title: '开单扣率', minimum: 0 },
      ticket_price: { type: 'number', title: '出票价', minimum: 0 },
      has_discount: {
        type: 'string',
        title: '有无票折',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        default: 0,
      },
      discount_rate: {
        type: 'number',
        title: '票折扣率',
        minimum: 0,
        description: '有票折时，必须>0',
      },
      deal_price: { type: 'number', title: '与客户JS价', minimum: 0 },
      change_reason: { type: 'string', title: '价格差异原因' },
      memo: { type: 'string', title: '备注' },
      change_price_desc: { type: 'string', title: '调价说明' },
    },
    required: [],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 110,
      grid: { span: 24 },
    },
    $industrys: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig(
        {
          params: () => {
            return {
              disabled: 0,
              isShowType: 'yes',
              goods_id: this.sf.value.goods_id
                ? this.sf.value.goods_id
                : 0, //流向中取传id
            };
          },
          attr: 'industrys',
        },
        'checkbox',
      ),
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: <selectModal>{
        url: '/goods/dg/select',
        params: { disabled: 0 },
        filterId: 'goods.id',
        attr: 'goods',
        modalSize: 700,
        rowClassName: (item, i) => {
          const isdisabled = item.goods.status == 0 ? 'red' : '';
          return i % 2 ? `${isdisabled} even` : isdisabled;
        },
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'goods.id',
          },
          {
            title: '部门信息',
            index: 'goods_dept.name',
          },
          {
            title: '货品名称',
            index: 'goods.name',
          },
          {
            title: '规格',
            index: 'goods.type',
          },
          {
            title: '所属公司',
            index: 'goods.sys_company.name',
            format: (item) => {
              return `${item.goods.sys_company.name} ${item.goods.status == 0 ? '禁用' : ''}`;
            }
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'goods.id',
          },
          {
            title: '货品名称',
            index: 'goods.name',
          },
          {
            title: '规格',
            index: 'goods.type',
          },
          {
            title: '所属公司',
            index: 'goods.sys_company.name',
          }
        ],
      },
    },
    $price_1: {
      widget: 'text',
      placeholder: '1级推广供价',
    },
    $price_2: {
      widget: 'text',
      hidden: true,
      placeholder: '2级推广供价',
    },
    $price_3: {
      widget: 'text',
      hidden: true,
      placeholder: '3级推广供价',
    },
    $price_4: {
      widget: 'text',
      hidden: true,
      placeholder: '4级推广供价',
    },
    $price_5: {
      widget: 'text',
      hidden: true,
      placeholder: '5级推广供价',
    },
    $bid_price: {
      widget: 'input',
      placeholder: '请填写中标价',
      change: () => {
        this.setTicketAndPrice();
        this.setDealPrice();
      },
    },
    $delivery_rate: {
      widget: 'input',
      placeholder: '请填写开单扣率',
      unit: '%',
      change: () => {
        this.setTicketAndPrice();
        this.setDealPrice();
      },
    },
    $ticket_price: {
      widget: 'input',
      placeholder: '请填写出票价',
      change: () => {
        this.setDealPrice();
      },
    },
    $has_discount: {
      placeholder: '请选择有无票折',
      change: value => {
        if (value == 0) {
          this.sf.setValue('/discount_rate', 0);
          this.sf.setValue(
            '/deal_price',
            this.deepGet(this.sf, 'value.ticket_price'),
          );
        }
      },
    },
    $discount_rate: {
      widget: 'input',
      placeholder: '请填写票折扣率',
      unit: '%',
      change: () => {
        this.setDealPrice();
      },
    },
    $deal_price: {
      placeholder: '请填写与客户JS价',
      precision: 4,
    },
    $change_reason: {
      placeholder: '价格差异原因',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $change_price_desc: {
      widget: 'textarea',
      placeholder: '请填写调价说明',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _saleRecordService: SaleRecordService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    const sale_level = this.deepGet(this.masterRecord, 'sale_level');
    //一级推广供价为必填项，如果推广级别为2级、3级、4级等，相对应的供价也为必填4.11
    if (sale_level > 4) {
      this.ui.$price_5.hidden = false;
      this.schema.required.push('price_5');
    }
    if (sale_level > 3) {
      this.ui.$price_4.hidden = false;
      this.schema.required.push('price_4');
    }
    if (sale_level > 2) {
      this.ui.$price_3.hidden = false;
      this.schema.required.push('price_3');
    }
    if (sale_level > 1) {
      this.ui.$price_2.hidden = false;
      this.schema.required.push('price_2');
    }

    this.setFormAttr();


    if (this.record.id > 0) {
      this._saleRecordService.viewDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          res.data.goods = res.data.goods ? merge({ goods: res.data.goods }, res.data.goods) : null;
          this.i = res.data;
        }
      });
    }
  }

  /** 统一设置表单额外项属性 */
  setFormAttr(): void {
    this.ui.$goods_id.config.params.sys_company_id = this.deepGet(
      this.masterRecord,
      'sys_company.id',
    );
    this.ui.$goods_id.config.params.dept_id = this.deepGet(
      this.masterRecord,
      'dept.id',
    );
  }

  /** 设置出票价 */
  setTicketAndPrice(): void {
    if (this.ticketPriceCount != undefined) {
      this.sf.setValue('/ticket_price', this.ticketPriceCount);
    }
  }

  /** 设置与客户结算价 */
  setDealPrice(): void {
    if (this.dealPriceCount != undefined) {
      this.sf.setValue('/deal_price', this.dealPriceCount);
    }
  }

  /**
   * 出票价计算
   * [出票价] = [中标价] * (1 - [开单扣率] * 0.01) 保留两位小数
   */
  get ticketPriceCount(): string {
    const sf = this.sf;
    if (
      sf &&
      sf.value.bid_price &&
      (sf.value.delivery_rate || sf.value.delivery_rate == 0)
    ) {
      return (sf.value.bid_price * (1 - sf.value.delivery_rate * 0.01)).toFixed(
        4,
      );
    }
  }

  /**
   * 与客户结算价计算
   * 如果有票折: [与客户JS价] = [出票价] - [中票价] * [票折扣率] * 0.01 保留两位小数
   * 如果无票折: [票折扣率] = 0; [与客户JS价] = [出票价]
   */
  get dealPriceCount(): string {
    const sf = this.sf;
    if (
      sf &&
      sf.value.ticket_price &&
      sf.value.bid_price &&
      (sf.value.discount_rate || sf.value.discount_rate == 0) &&
      sf.value.has_discount == 1
    ) {
      return (
        sf.value.ticket_price -
        sf.value.bid_price * sf.value.discount_rate * 0.01
      ).toFixed(4);
    } else if (sf.value.has_discount == 0) {
      return sf.value.ticket_price;
    }
  }

  save(value: SalerecordDtl) {
    value = this.filterAttribute(
      Object.assign(value, { sale_record_id: this.masterRecord.id }),
    );
    this.sub(value)
  }

  sub(value) {
    this._saleRecordService.priceAdjustment(this.record.id, value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
