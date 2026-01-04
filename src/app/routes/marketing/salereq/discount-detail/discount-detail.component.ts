import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { MarketingSalereqDiscountAddComponent } from '../discount-add/discount-add.component';
import { SalereqService } from '../../../../service/salereq.service';
import { NzMessageService } from 'ng-zorro-antd';

@Component({
  selector: 'app-marketing-salereq-discount-detail',
  templateUrl: './discount-detail.component.html',
  providers: [FullSpinService],
})
export class MarketingSalereqDiscountDetailComponent extends TableBasis implements OnInit {
  url: string = '/sale_request/discount/list';
  record: any;
  exportUrl: string = '/sale_request/discount/export';
  searchSchema: SFSchema = {
    properties: {}
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    {
      title: '来源模块', index: 'source_type_text',
      filter: {
        key: 'source_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ_DISCOUNT_SOURCE_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '折扣类型', index: 'type_text' },
    {
      title: '是否计业绩', render: 'is_performance', filter: {
        key: 'is_performance',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '货品名称', render: 'goods' },
    { title: '单号', index: 'discount_id', render: 'discount_id' },
    { title: '销售申请单号', index: 'sale_request_id' },
    {
      title: '可用余额', index: 'balance',
      key: 'balance',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '本次使用金额', index: 'money', render: 'money',
      key: 'money',
      statistical: { type: 'sum', currency: false },
    },
  ];

  constructor(
    private _salereqService: SalereqService,
    private _injector: Injector,
    private _message: NzMessageService,
    public fullSpinService: FullSpinService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal.create(MarketingSalereqDiscountAddComponent, { i: { id: 0 }, record: this.record }, { size: 1400 }).subscribe(() => {
      this.reload();
    });
  }

  /**
   * 编辑金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editDtlChange(value, item, instance): void {
    // 确定当前操作允许的金额类型（正数或负数）
    const shouldBeNegative = this.record.type === 2;
    const isValid = shouldBeNegative ? value.money < 0 : value.money > 0;
    const errorMessage = shouldBeNegative
      ? '退单只能输入负数'
      : '只能输入正数';

    if (!isValid) {
      this._message.warning(errorMessage);
      instance.recoverValue();
      return;
    }
    this._salereqService
      .editSaleDiscount(item.id, value.money)
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
          this.reload();
        } else {
          instance.recoverValue();
        }
      });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removeSaleDiscount(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
