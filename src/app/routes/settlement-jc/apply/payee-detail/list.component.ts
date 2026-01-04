import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { SettlementApplyEditComponent } from '../payee-form/payee-form.component';
import { TableBasis } from '../../../table-basis';
import { SettlementJcService } from '../../../../service/settlement-jc.service';

@Component({
  selector: 'app-settlement-apply-payee-detail-list',
  templateUrl: './list.component.html',
})
export class SettlementApplyPayeeDetailListComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/settlement/payee/list';
  record: any = {};
  ageMsg = ''
  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号'
      }
    }
  };

  /** 付款明细 */
  columns: STColumn[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '类型', index: 'payment_type_text' },
    { title: '收款人姓名', index: 'payee.name', },
    { title: '开户行', index: 'payee.bank_deposit' },
    { title: '付款金额', sort: true, index: 'money', statistical: 'sum', key: 'sum1', renderTitle: 'fkMoneyTitle' },
    { title: '银行账号', index: 'payee.bank_account' },
    { title: '是否公司', index: 'payee.is_company', type: 'yn', yn: { truth: 1 } },
    { title: '身份证号', index: 'payee.id_card_no' },
    { title: '联系方式', index: 'payee.mobile', render: 'mobile', },
    { title: '收款人类型', index: 'payee.type_name' },
    { title: '开户所在地', render: 'region' },
    { title: '分配金额', sort: true, index: 'allocation_money', statistical: 'sum', key: 'sum2', },
    { title: '付款时间', sort: true, index: 'pay_date' },
    { title: '备注', index: 'memo' },
    { title: 'OA流水单号', index: 'oa_code' },
    {
      title: '操作',
      fixed: 'right',
      width: '100px',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SettlementApplyEditComponent, { record, mainData: this.record, settementId: this.record.id }, { size: 'md' }).subscribe(() => this.st.reload());
          }
        },
        {
          text: () => {
            return '<span class="red">删除</span>';
          },
          iif: (item) => item._auth.delete,
          type: 'del',
          click: (record) => {
            this._settlementJcService.payeeListRemove([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _settlementJcService: SettlementJcService,) {
    super(_injector);
  }

  ngOnInit(): void {
  }

  /**计算年龄 */
  calculateAge(item) {
    if (item.payee && item.payee.is_company == 0 && item.payee.id_card_no) {
      let idCard = item.payee.id_card_no
      if (idCard.length === 18) {
        const yearOfBirth = idCard.substr(6, 4);
        const monthOfBirth = idCard.substr(10, 2);
        const dayOfBirth = idCard.substr(12, 2);
        const today = new Date();
        let age = today.getFullYear() - yearOfBirth;
        if (today.getMonth() + 1 < monthOfBirth || (today.getMonth() + 1 == monthOfBirth && today.getDate() < dayOfBirth)) {
          age--;
        }
        this.ageMsg = `${age}，年龄不在16-65之内`
        if (age <= 65 && age >= 16) {
          return false
        } else {
          return true
        }
      } else {
        return false
      }
    } else {
      return false
    }
  }
}
