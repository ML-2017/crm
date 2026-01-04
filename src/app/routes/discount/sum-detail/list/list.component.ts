import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { DiscountService } from '../../../../service/discount.service';
import { DiscountSumDetailCreateComponent } from '../create/create.component';
import { DiscountSumEditDtlComponent } from '../../sum/edit-dtl/edit-dtl.component';
import { TicketDiscountDtlForm } from '../../../../interface/from.interface';
import { DiscountSumDetailDiffFormComponent } from '../diff-form/diff-form.component';

@Component({
  selector: 'app-discount-sum-detail-list',
  templateUrl: './list.component.html',
})
export class DiscountSumDetailListComponent extends TableBasis
  implements OnInit {
  url: string = '/ticket_discount/dtl/list';
  exportUrl: string = '/ticket_discount/dtl/export';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司',
      index: 'ticket_discount.sys_company.name',
    },
    {
      title: '票折金额ID',
      index: 'ticket_discount.id',
      type: 'link',
      render: 'ticket_discount_id',
    },
    {
      title: '推广人',
      index: 'ticket_discount.promoter.name',
      render: 'promoter',
    },
    {
      title: '发货单号',
      index: 'ticket_discount.fhd.cdlcode',
      type: 'link',
      click: item => {
        this.router.navigateByUrl(
          `/marketing/invoice?autoid=${this.deepGet(
            item,
            'ticket_discount.fhd.autoid',
          )}`,
        );
      },
    },
    {
      title: '销售申请单号',
      index: 'ticket_discount.fhd.sale_request_id',
      type: 'link',
      click: item => {
        this.router.navigate([
          '/marketing/salereq',
          this.deepGet(item, 'ticket_discount.fhd.sale_request_id'),
        ]);
      },
    },
    { title: '批号', index: 'ticket_discount.fhd.cbatch' },
    {
      title: '货品',
      index: 'ticket_discount.goods.name',
      render: 'goods',
      filter: { type: 'keyword', key: 'goods_name' },
    },
    { title: '货品规格', index: 'ticket_discount.goods.type' },
    {
      title: '终端名称',
      index: 'ticket_discount.terminal_type_name',
      render: 'terminal',
      filter: { type: 'keyword', key: 'terminal_name' },
    },
    { title: '票折金额', index: 'source_amount' },
    { title: '票折类型', index: 'ticket_discount.type_name' },
    { title: '金额', index: 'amount' },
    { title: '备注', index: 'memo' },
    {
      title: '扣率',
      index: 'ticket_discount.js_rate',
      width: '80px',
      fixed: 'right',
    },
    {
      title: '实际金额',
      index: 'js_amount',
      key: 'js_amount',
      statistical: { type: 'sum', currency: false },
      width: '100px',
      fixed: 'right',
    },
    {
      title: '本次使用金额',
      index: 'amount',
      key: 'amount',
      statistical: { type: 'sum', currency: false },
      render: 'amount',
      width: '100px',
      fixed: 'right',
    },
    { title: '关联ID', index: 'diff_id', width: '60px' },
    {
      title: '操作',
      fixed: 'right',
      width: '120px',
      className: 'text-center',
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                DiscountSumEditDtlComponent,
                { record, readOnlys: ['type'] },
                { size: 400 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth.diff,
          text: '联动补差',
          click: record => {
            this.modal
              .create(
                DiscountSumDetailDiffFormComponent,
                { record },
                { size: 400 },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.countFiexdW(this.columns);
    this.STConfig.scroll = { x: 'max-content' };
  }

  /**
   * 新增
   * @param {number} bindType 类型, 1 销售申请 2 结算申请
   * @param {any} params 查询参数
   * @param {any} mainRecord 主单数据
   */
  add(bindType: number, params: any, mainRecord: any): void {
    this.modal
      .createStatic(
        DiscountSumDetailCreateComponent,
        { i: {}, bindType, params, mainRecord },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 编辑单个本次使用金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editAmountChange(value, item, instance): void {
    const params: TicketDiscountDtlForm = {
      ticket_discount_id: item.ticket_discount_id,
      type: item.type,
      amount: value,
    };

    this._discountService.editDtl(item.id, params).subscribe(res => {
      if (res.code === 0) {
        instance.loading = false;
        this.reload();
      } else {
        instance.recoverValue();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._discountService.removeDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**去子页面 */
  goSubPage(id) {
    this.router.navigateByUrl(`/discount/sum?id=${id}}`);
  }
}
