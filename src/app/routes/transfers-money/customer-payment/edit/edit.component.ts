import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { head } from 'lodash';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { filterFundSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-transfers-money-customer-payment-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyCustomerPaymentEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'], default: 1 },
      kx_type: { type: 'string', title: '款项类型', enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'] },
      delivery_company_id: { type: 'string', title: '配送公司' },
      operator_id: { type: 'string', title: '业务员' },
      region: { type: 'string', title: '代理区域' },
      hk_date: { type: 'string', title: '汇款日期', default: new Date() },
      bank: { type: 'string', title: '汇入行' },
      hk_user: { type: 'string', title: '汇款人(单位)' },
      amount_tg: { type: 'number', title: '推广保证金', default: 0 },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'kx_type',
      'delivery_company_id',
      'operator_id',
      'region',
      'hk_date',
      'bank',
      'hk_user',
      'memo',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        this.sf.setValue('/delivery_company_id', null);
        this.setFormQueryParams(value);
      }
    },
    $dk_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择到款方式',
    },
    $kx_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择款项类型',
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
      change: (item) => {
        if (!this.record.id) {
          this.sf.setValue('/hk_user', this.deepGet(head(item), 'name'));
        }
      }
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
    },
    $region: {
      placeholder: '请填写代理区域',
    },
    $hk_date: {
      widget: 'date',
      placeholder: '请选择汇款日期',
    },
    $bank: {
      placeholder: '请填写汇入行',
    },
    $hk_user: {
      placeholder: '请填写汇款人(或单位)',
    },
    $amount_tg: {
      hidden: true,
      placeholder: '请填写推广保证金',
      visibleIf: {
        kx_type: (value) => {
          return value == 2;
        }
      }
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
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
    if (this.record.id > 0) {
      this.schema.properties.sys_company_id.readOnly = true;
      this._transfersService.getKdkDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.kx_type.readOnly = true;
          this.schema.properties.delivery_company_id.readOnly = true;
        }
        this._transfersService.kdkView(this.record.id).subscribe((res) => {
          if (res.code === 0) {
            this.i = res.data;
            this.setFormQueryParams(this.deepGet(res.data, 'sys_company.id'));
          }
        });
      });
    }
  }

  /** 设置业务员|配送公司查询参数 */
  setFormQueryParams(sysCompanyId): void {
    this.ui.$delivery_company_id.config.params.sys_company_id = sysCompanyId;
    this.ui.$operator_id.config.params.sys_company_id = sysCompanyId;
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._transfersService.kdkEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.kdkAdd(value).subscribe((res) => {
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
