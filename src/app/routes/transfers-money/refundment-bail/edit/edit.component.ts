import { Component, OnInit, AfterViewInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { head } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { isNum } from '../../../../utils/form-validator';
import { filterFundSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-transfers-money-refundment-bail-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyRefundmentBailEditComponent extends BaseForm implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  /** 是否从保证金进入 */
  bondTo: boolean = false;
  skTypeList: any = this.cacheService.getNone('ddl')['TRANSFER.SK_TYPE']
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      delivery_company_id: { type: 'string', title: '配送公司' },
      operator_id: { type: 'string', title: '业务员' },
      amount: { type: 'number', title: '金额' },
      memo: { type: 'string', title: '转款原因' },
      is_tg: { type: 'string', title: '推广保证ID', default: 0 },
      region: { type: 'string', title: '代理区域' },
      price_id: { type: 'string', title: '操作品种' },
      bank_account: { type: 'string', title: '付款单位开户名' },
      bank_deposit: { type: 'string', title: '收款单位开户行' },
      bank_no: { type: 'string', title: '收款单位银行账号' },
      sk_type: { type: 'string', title: '收款类型', enum: this.skTypeList },
    },
    required: [
      'dk_type',
      'delivery_company_id',
      'operator_id',
      'memo',
      'is_tg',
      'region',
      'bank_deposit',
      'bank_account',
      'bank_no',
      'sk_type'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        this.sf.setValue('/delivery_company_id', null);
        this.sf.setValue('/operator_id', null);
        this.setFormQueryParams(value);
      },
    },
    $dk_type: {
      widget: 'select',
      placeholder: '请选择到款方式',
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: companyConfig({ params: { disabled: 1 }, attr: 'company' }),
    },
    $operator_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: ufCustomerConfig({ attr: 'operator', params: { user_id: this.deepGet(this.settingsService, 'user.id') } }),
      change: (item) => {
        this.ui.$price_id.config.url = `/price/select?operator_id=${item[0].id}`;
      }
    },
    $amount: {
      placeholder: '请填写金额',
      validator: (value) => {
        if (!this.bondTo) return [];
        return parseFloat(value) !== 0 ? [] : [{ keyword: 'required', message: '金额不合法, 只限不等于0' }];
      }
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $is_tg: {
      hidden: true,
      placeholder: '请填写推广保证金ID',
    },
    $region: {
      placeholder: '请填写代理区域',
    },
    $price_id: {
      widget: 'select-modal',
      placeholder: '请选择货品价格',
      config: <selectModal>{
        params: { disabled: 0 },
        url: `/price/select`,
        modalSize: 1100,
        specifyId: 'id',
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
      },
      visibleIf: {
        operator_id: (value: any) => {
          return !!value;
        }
      },
    },
    $bank_account: {
      placeholder: '请填写付款单位开户名',
      // blur: () => {
      //   if (this.bondTo && this.i.type === 1) {
      //     let str = this.sf.getProperty('/bank_account')._value
      //     if (str.length > 4) {
      //       this.sf.setValue('/sk_type', 2);
      //     } else {
      //       this.sf.setValue('/sk_type', 1);
      //     }
      //   }
      // },
    },
    $bank_deposit: {
      placeholder: '请填写收款单位开户行',
    },
    $bank_no: {
      placeholder: '请填写收款单位银行账户',
      validator: (value: string) => {
        return isNum(value);
      }
    },
    $sk_type: {
      widget: 'select',
      placeholder: '请选择收款类型',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _transfersService: TransfersService,
  ) {
    super(_injector);
  }
  ngOnInit(): void {
    if (this.bondTo) {
      this.schema.properties.amount.description = `当前可用金额 ${this.i.amount}`;
      this.schema.properties.operator_id.readOnly = true;
      this.schema.properties.sys_company_id.readOnly = true;
      this.schema.properties.amount.maximum = parseFloat(this.i.amount);
      this.setFormQueryParams(this.i.sys_company_id);
      this.ui.$price_id.config.url = `/price/select?customer_uf_code=${this.deepGet(this.i, 'customer.id')}`;
      if (this.i.type === 1) {
        this.i.sk_type = 2
        this.schema.properties.sk_type.readOnly = true;
      } else {
        this.i.sk_type = 3
        this.schema.properties.sk_type.readOnly = true;
      }
    } else {
      this.schema.properties.sk_type.readOnly = true;
    }
    if (this.record.id > 0) {
      this.ui.$amount.hidden = true;
      this.schema.properties.sys_company_id.readOnly = true;
      this._transfersService.getBtkDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.delivery_company_id.readOnly = true;
          this.schema.properties.operator_id.readOnly = true;
        }
        this._transfersService.btkView(this.record.id).subscribe((res) => {
          if (res.code === 0) {
            this.i = res.data;
            this.setFormQueryParams(this.deepGet(res.data, 'sys_company.id'));
          }
        });
      });
    } else if (!this.bondTo) {
      this.i.sk_type = 2
      this.ui.$amount.hidden = true;
    }
  }

  /** 设置业务员|配送公司查询参数 */
  setFormQueryParams(sysCompanyId): void {
    this.ui.$delivery_company_id.config.params.sys_company_id = sysCompanyId;
    this.ui.$operator_id.config.params.sys_company_id = sysCompanyId;
  }

  ngAfterViewInit(): void {
    if (this.i && parseFloat(this.i.amount) === 0) {
      this.sf.setValue('/amount', null);
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      value.price_id = value.price_id == this.i.id ? this.deepGet(this.i, 'price_id') : value.price_id;
      this._transfersService.btkEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.btkAdd(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(this.bondTo ? res.data : true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
