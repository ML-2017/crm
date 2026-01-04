import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { sumBy } from 'lodash';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { UserService } from '../../../../service/user.service';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { map } from 'rxjs/operators';
import { SettlementMergePayComponent } from '../pay/pay.component';

@Component({
  selector: 'app-settlement-merge-list',
  templateUrl: './list.component.html',
  styleUrls: ['../merge.less'],
})
export class SettlementMergeListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/merge/list';
  exportUrl: string = '/settlement/merge/export';
  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          placeholder: '请选择所属公司',
          allowClear: true,
        },
      },
      creator_id: {
        type: 'string',
        title: '创建人',
        ui: {placeholder: '请输入创建人'},
      },
      paid: {
        type: 'string',
        title: '是否已付款',
        enum: [{label: '全部', value: null}, {label: '是', value: 1}, {label: '否', value: 0}],
        ui: {
          placeholder: '请选择',
          allowClear: true,
          widget: 'select',
        }
      },
      settlement_id: {
        type: 'string',
        title: 'JS单ID',
        ui: {placeholder: '请输入JS单ID'}
      },
      payee_name: {
        type: 'string',
        title: '收款人姓名',
        ui: {placeholder: '请输入收款人姓名'}
      },
      amount_from: {
        type: 'number',
        title: '付款金额>=',
        ui: {placeholder: '请输入付款金额（大于或等于）'}
      },
      amount_to: {
        type: 'number',
        title: '付款金额<=',
        ui: {placeholder: '请输入付款金额（小于或等于）'}
      },
      s3_id: {
        type: 'string',
        title: 'JS会计',
        ui: {
          placeholder: '请选择JS会计',
          widget: 'select',
          allowClear: true,
          showSearch: true,
          asyncData: () => this._userService.getUserList({role_ids: 7, pi: 1, ps: 10000}).pipe(
            map((m) => {
              return m.data.map(v => {
                return {label: v.name, value: v.id};
              });
            })
          )
        }
      },
      s3_from: {
        type: 'string',
        title: '会计审核',
        ui: {
          widget: 'date',
          end: 's3_to',
        }
      },
      s3_to: {
        type: 'string',
        ui: {widget: 'date'}
      },
      fy_types: {
        type: 'string',
        title: '费用形式',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'],
        ui: {
          placeholder: '请选择费用形式',
          widget: 'select',
          allowClear: true,
          showSearch: true,
          mode: 'multiple',
        }
      },
      pk_date_from: {
        type: 'string',
        title: '排款日期',
        ui: {
          widget: 'date',
          end: 'pk_date_to',
        }
      },
      pk_date_to: {
        type: 'string',
        title: '排款日期',
        ui: {widget: 'date'}
      },
      pay_at_from: {
        type: 'string',
        title: '付款日期',
        ui: {
          widget: 'date',
          end: 'pay_at_to',
        }
      },
      pay_at_to: {
        type: 'string',
        title: '付款日期',
        ui: {widget: 'date'}
      },
      oa_no: {
        type: 'string',
        title: 'OA流水单号',
      },
      'region[]': {
        type: 'string',
        title: '开户所在地',
        enum: this.cacheService.getNone('district'),
        ui: { 
          widget: 'cascader',
          placeholder: '请选择开户所在地',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        }
      },
      payee_type: {
        type: 'string',
        title: '收款人类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
        ui: { 
          widget: 'select', 
          allowClear: true,
          placeholder: '请选择收款人类型' 
        }
      },
      is_company: {
        type: 'string',
        title: '是否公司',
        enum: [{label: '是', value: 1}, {label: '否', value: 0}],
        ui: { 
          widget: 'select', 
          allowClear: true,
          placeholder: '请选择是否公司' 
        }
      },
      bill_office: {
        type: 'string',
        title: '排款单位',
        ui: {placeholder: '请输入排款单位'}
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left'},
    { title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '类型', index: 'fk_type_name', 
      filter: {
        key: 'fy_types',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SETTLEMENT.FK_TYPE'], 'label', 'value'),
        multiple: true,
      },
    },
    { title: '费用形式', index: 'fy_type_name',
      filter: {
        key: 'fy_types',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'], 'label', 'value'),
        multiple: true,
      },
    },
    { title: '收款人姓名', index: 'name' },
    { title: '身份证号', index: 'id_card_no' },
    { title: '是否公司', render: 'is_company', 
      filter: {
        multiple: false,
        menus: [{text: '是', value: 1}, {label: '否', value: 0}],
      } 
    },
    { title: '收款人类型', render: 'type_name',  
      filter: {
        key: 'payee_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'], 'label', 'value'),
      }
    },
    { title: '开户所在地', render: 'region' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '银行账号', index: 'bank_account' },
    { 
      title: '付款金额', sort: true, 
      index: 'amount', 
      key: 'sum_amount', 
      statistical: {
        type: (values: number[], col: STColumn, list: STData[], rawData: any) => {
          return ({ value: rawData.sum_amount, text: `${rawData.sum_amount}` });
        },
        currency: false,
      } 
    },
    { 
      title: '预估付款金额', 
      sort: true, 
      index: 'estimate_amount', 
      key: 'sum_estimate_amount', 
      statistical: {
        type: (values: number[], col: STColumn, list: STData[], rawData: any) => {
          return ({ value: rawData.sum_estimate_amount, text: `${rawData.sum_estimate_amount}` });
        },
        currency: false,
      } 
    },
    { 
      title: '实际付款明细',
      sort: true, 
      index: 'actual_amount', 
      key: 'sum_actual_amount', 
      statistical: {
        type: (values: number[], col: STColumn, list: STData[], rawData: any) => {
          return ({ value: rawData.sum_actual_amount, text: `${rawData.sum_actual_amount}` });
        }, 
        currency: false,
      } 
    },
    { title: '排款单位', index: 'bill_office', render: 'bill_office' },
    { title: 'JS单号/会计审核/排款日期', index: 'payees', render: 'payees' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '付款', index: 'payer.name', render: 'payer' },
    { title: '付款日期', sort: true, index: 'pay_at' },
    { title: 'OA流水单号', index: 'oa_no', render: 'oa_no',  
      filter: {
        type: 'keyword',
        key: 'oa_no',
      },
    },
    { title: '付款次数', index: 'pay_count', filter: {type: 'keyword'} },
  ];

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
    private _userService: UserService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 求和已选择的付款金额/预估付款金额/实际付款金额 */
  get fkSums(): object {
    const obj = {
      amount: 0, //付款金额
      estimate_amount: 0, //预估付款金额
      actual_amount: 0, //实际付款金额
    }
    this.selectedRows.forEach(item=>{
      obj.amount += (Number(item.amount) ||0);
      obj.estimate_amount += (Number(item.estimate_amount) ||0);
      obj.actual_amount += (Number(item.actual_amount) ||0);
    })
    return obj;
  }


  /** 取消付款 */
  cancelPayment(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.mergeUnpay(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }

  /** 付款 */
  payment(): void {
    this.modal.createStatic(SettlementMergePayComponent, {i: {}, listItemData: this.selectedRows}, {size: 'md'}).subscribe(() => this.reload());
  }

  /**
   * 查看结算单
   * @param {number} 结算单ID
   */
  viewSettlement(id: number): void {
    this.router.navigate(['/settlement/apply', id]);
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.payMergeRemove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
