import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFSchemaEnumType } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { filterObjEmpty } from '../../../../utils/utils-function';

@Component({
  selector: 'app-settlement-apply-deduction-discount-list',
  templateUrl: './list.component.html',
})
export class SettlementApplyDeductionDiscountListComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any;
  main: any;
  params: any = {};
  dateRange: any;
  /** 票折类型 */
  ticketDiscountTypeOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'TICKET_DISCOUNT_LEDGER.DTL.CHECK_TYPE'
  ];
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    {
      title: '票折类型',
      index: 'ticket_discount_ledger_dtl.type_name',
    },
    {
      title: '终端',
      render: 'terminal',
    },
    {
      title: '货品',
      render: 'goods',
    },
    { title: '规格', render: 'goods_type' },
    {
      title: '批号',
      index: 'ticket_discount_ledger_dtl.c_batch',
    },
    { title: '配送/库存日期', index: 'ticket_discount_ledger_dtl.ds_date', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '数量', index: 'ticket_discount_ledger_dtl.num' },
    { title: '票折金额', index: 'ticket_discount_ledger_dtl.amount' },
    { title: '其他抵扣', index: 'other_deduct_amount' },
    { title: '本单抵扣', index: 'amount' },
    { title: '剩余未抵扣', index: 'remaining_amount' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/settlement/ticket_discount_ledger_dtl/list?settlement_dtl_id=${this.record.id}`
  }

  /** 日期范围改变 */
  onChangeDate(value) {
    if (value.length > 0) {
      this.params.ds_date_from = format(value[0], 'YYYY-MM-DD')
      this.params.ds_date_to = format(value[1], 'YYYY-MM-DD')
    } else {
      this.params.ds_date_from = ''
      this.params.ds_date_to = ''
    }
  }

  /** 搜索 */
  search() {
    this.searchFrom(filterObjEmpty(this.params));
  }

  /** 重置 */
  searchReset() {
    this.dateRange = null;
    this.params = {
      type: null,
      terminal_name: null,
      ds_date_from: null,
      ds_date_to: null,
    }
    this.searchFrom(filterObjEmpty(this.params));
  }
}
