import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { discountConfig } from '../../../../selects/index.select';
import { SalereqService } from '../../../../service/salereq.service';
import { SettlementApplyService } from '../../../../service/settlement.service';

@Component({
  selector: 'app-discount-sum-detail-cerate',
  templateUrl: './create.component.html',
})
export class DiscountSumDetailCreateComponent extends BaseForm
  implements OnInit {
  /** 主单数据 */
  mainRecord: any = {};
  /** 查询参数 */
  params: any = {};
  /** 绑定类型 2销售申请单 3结算申请单 */
  bindType: number;

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '票折选择' },
    },
    required: ['ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'select-modal',
      config: <selectModal>discountConfig(
        {
          checkboxTagPath: 'id',
          filterName: 'id',
          scroll: { x: '1000px' },
          noResultAddFunCallback: () => {
            let param = {
              creatorId: this.mainRecord.creator.dept_id,
              customerId: this.mainRecord.customer_id,
              customer: JSON.stringify(this.mainRecord.customer),
              company: JSON.stringify(this.mainRecord.company),
            };
            this._modalService.closeAll();
            this.router.navigate(['/discount/sum'], {
              queryParams: param,
            });
          },
          searchSchema: <SFSchema>{
            properties: {
              promoter_name: {
                type: 'string',
                title: '推广人',
                ui: { placeholder: '请输入推广人' },
              },
              company_name: {
                type: 'string',
                title: '配送公司',
                ui: { placeholder: '请输入配送公司' },
              },
              terminal_name: {
                type: 'string',
                title: '终端',
                ui: { placeholder: '请输入终端' },
              },
              type: {
                type: 'string',
                title: '票折类型',
                enum: this.cacheService.getNone('ddl')['TICKET.DISCOUNT.TYPE'],
                ui: {
                  widget: 'select',
                  allowClear: true,
                  placeholder: '请选择票折类型',
                },
              },
              goods_name: {
                type: 'string',
                title: '货品名称',
                ui: { placeholder: '请输入货品名称' },
              },
            },
          },
          searchUi: <SFUISchema>{
            '*': {
              spanLabelFixed: 80,
              grid: { span: 6 },
            },
          },
        },
        'checkbox',
      ),
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _salereqService: SalereqService,
    private _modalService: NzModalService,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$ids.config.params = this.params;
  }

  /**
   * 绑定销售申请票折
   * @param {number[]} value
   */
  bindSalereqDiscount(value): void {
    this._salereqService
      .bindTicketDiscount(this.mainRecord.id, value)
      .subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
  }

  /**
   * 绑定结算申请单票折
   * @param {number[]} value
   */
  bindSettlementDiscount(value): void {
    this._settlementApplyService
      .bindTicketDiscount(this.mainRecord.id, value)
      .subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
  }

  /** 保存 */
  save(value: any) {
    if (this.bindType == 2) {
      this.bindSalereqDiscount(value);
    } else if (this.bindType == 3) {
      this.bindSettlementDiscount(value);
    }
  }

  close() {
    this.modal.destroy();
  }
}
