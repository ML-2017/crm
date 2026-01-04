import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { SalereqService } from '../../../../service/salereq.service';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { first } from 'lodash';
import { filterAttr } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-marketing-salereq-detail-edit',
  templateUrl: './detail-edit.component.html',
})
export class MarketingSalereqDetailEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  isBatch: boolean;

  /** 主单数据 */
  master_record: any;
  schema: SFSchema = {
    properties: {
      price_id: { type: 'string', title: '货品' },
      unit_price: { type: 'number', title: '单价', minimum: 0 },
      new_discount: { type: 'number', title: '折扣' },
      package: { type: 'string', title: '批号小号', readOnly: true },
      suggest_batch: { type: 'string', title: '建议批号' },
      memo: { type: 'string', title: '备注' },
    },
    required: ['price_id', 'unit_price', 'new_discount'],
  };
  batchSchema: SFSchema = {
    properties: {
      price_ids: { type: 'string', title: '货品' },
    },
    required: ['price_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $price_id: {
      widget: 'select-modal',
      placeholder: '请选择货品价格',
      config: <selectModal>{
        params: { disabled: 0 },
        url: `/price/select`,
        modalSize: 'lg',
        specifyId: 'id',
        filterId: 'goods.id',
        attr: 'goods',
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '货品ID',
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
            title: '申请价',
            index: 'price',
          },
          {
            title: 'JS价',
            index: 'deal_price',
          },
          {
            title: '参考价',
            index: 'dept_goods.ref_price',
          },
          {
            title: '参考价分值',
            index: 'dept_goods.ref_price_point',
          },
          {
            title: '包装量',
            index: 'goods.rel',
          },
          {
            title: '创建人',
            index: 'creator.name',
          },
        ],
        showTable: [
          {
            title: '货品ID',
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
            title: '包装量',
            index: 'goods.rel',
          },
        ],
      },
      change: (items: any[]) => {
        const item = first(items);
        if (this.sf) {
          this.sf.setValue(
            '/unit_price',
            typeof item.price === 'object'
              ? this.deepGet(item, 'unit_price')
              : item.price,
          );
        }
      },
    },
    $price_ids: {
      widget: 'select-modal',
      placeholder: '请选择货品价格',
      config: <selectModal>{
        url: '/price/select',
        modalSize: 1200,
        attr: 'goods',
        checkboxTagPath: 'goods.name',
        rowClassName: (item, i) => {
          item.disabled = item.goods.status == 0 || item.dept_goods.status == 0 || item.goods.delivery_company_is_lock || item.dept_goods.disable_tips != ''
          const isdisabled = item.goods.status == 0 || item.dept_goods.status == 0 || item.goods.delivery_company_is_lock || item.dept_goods.disable_tips != '' ? 'gray-400' : '';
          return i % 2 ? `${isdisabled} even` : isdisabled;
        },
        columns: [
          {
            type: 'checkbox',
            title: 'ID',
            index: 'id',
          },
          {
            title: '货品ID',
            index: 'goods.id',
            format: item => {
              return `${item.goods.id} <span class="red">${item.dept_goods.disable_tips} ${item.goods.delivery_company_is_lock ? '商业公司中锁定该货品不可发货' : ''} </span>`;
            },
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
            title: '申请价',
            index: 'price',
          },
          {
            title: 'JS价',
            index: 'deal_price',
          },
          {
            title: '参考价',
            index: 'dept_goods.ref_price',
          },
          {
            title: '参考价分值',
            index: 'dept_goods.ref_price_point',
          },
          {
            title: '包装量',
            index: 'goods.rel',
          },
          {
            title: '创建人',
            index: 'creator.name',
          },
        ],
        showTable: [
          {
            title: '货品ID',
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
            title: '包装量',
            index: 'goods.rel',
          },
        ],
      },
    },
    $unit_price: {
      placeholder: '请填写单价',
    },
    $new_discount: {
      placeholder: '请填写折扣',
    },
    $package: {
      placeholder: '请填写批号小号',
      visibleIf: {
        package: (value: any) => {
          return !!value;
        },
      },
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请输入备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$price_ids.config.url = this.ui.$price_id.config.url = `/price/select?customer_id=
    ${this.master_record.customer_id}
    &sys_company_id=${this.master_record.sys_company_id}
    &creator_id=${this.master_record.creator_id}
    &lock_delivery_company_id=${this.master_record.delivery_company_id}
    &dept_id=${this.deepGet(this.master_record, 'creator.dept_id')}
    &province_id=${this.deepGet(this.master_record, 'customer.province_id')}
    `;
    if (this.record.id > 0)
      this._salereqService.viewDtl(this.record.id).subscribe(res => {
        if (res.code === 0) {
          res.data.id = res.data.price_id; // select-modal 设计缺陷, 暂且用货品价格ID覆盖细单ID
          this.i = res.data;
        }
      });
  }

  save(value: SalereqDtlForm) {
    value = Object.assign({ sale_request_id: this.master_record.id }, value);
    if (this.record.id > 0) {
      const param = filterAttr(
        ['sale_request_id', 'price_id', 'unit_price', 'new_discount', 'memo'],
        value,
      );
      this._salereqService.editDtl(this.record.id, param).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      if (this.isBatch) {
        this._salereqService.batchAddDtl(value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      } else {
        this._salereqService.addDtl(value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      }
    }
  }

  close() {
    this.modal.destroy();
  }
}
