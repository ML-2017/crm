import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { GoodsUnitPriceForm } from '../../../../interface/from.interface';
import { GoodsUnitPriceService } from '../../../../service/goods_unitprice.service';
import { year } from '../../../../utils/utils-function';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { merge } from 'lodash';
@Component({
  selector: 'app-settlement-bgz-goods-unitprice-edit',
  templateUrl: './edit.component.html',
})
export class SettlementBgzGoodsUnitpriceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 是否复制 */
  isCopy: boolean;

  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '年度', enum: year().map(m => ({ label: `${m}年`, value: m })), default: new Date().getFullYear() },
      dept_id: { type: 'string', title: '部门' },
      goods_id: { type: 'string', title: '货品' },
      goods_no: { type: 'string', title: '批号' },
      real_goods_price: { type: 'number', title: '正品结算单价', minimum: 0 },
      send_goods_price: { type: 'number', title: '赠品结算单价', minimum: 0, default: 0 },
      memo: { type: 'string', title: '备注' },
    },
    required: ['year', 'dept_id', 'goods_id', 'real_goods_price', 'send_goods_price'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $year: {
      widget: 'select',
      placeholder: '请选择年度',
      allowClear: true,
    },
    $dept_id: {
      widget: 'select',
      placeholder: '请选择部门',
      allowClear: true,
      showSearch: true,
      dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
      asyncData: () => this._goodsUnitPriceService.queryDeposit().pipe(
        map(m => {
          return m.data.map(v => ({ label: v.name, value: v.id }));
        }),
      ),
      change: () => {
        if (this.sf) {
          this.sf.setValue('/goods_id', null);
        }
      }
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
      visibleIf: {
        dept_id: (value: any) => {
          this.ui.$goods_id.config.params['dept_id'] = value;
          return value != null && value !== '';
        }
      },
    },
    $goods_no: {
      placeholder: '请填写批号',
    },
    $real_goods_price: {
      widget: 'input',
      placeholder: '请填写正品结算单价',
      change: (value) => {
        this.sf.setValue('/send_goods_price', value);
      },
    },
    $send_goods_price: {
      placeholder: '请填写赠品结算单价',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _goodsUnitPriceService: GoodsUnitPriceService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._goodsUnitPriceService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          // 合并部门货品到货品部门
          res.data.goods = res.data.goods ? merge({ goods: res.data.goods }, res.data.goods) : null;
          this.i = res.data;
        }
      });
    }
  }

  save(value: GoodsUnitPriceForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0 && !this.isCopy) {
      this._goodsUnitPriceService.edit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._goodsUnitPriceService.add(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
