import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { TransfersService } from '../../../../service/transfers.service';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { TransferYfkForm } from '../../../../interface/from.interface';
import { isNum } from '../../../../utils/form-validator';
import { filterFundSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-transfers-money-sale-payment-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneySalePaymentEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      kx_type: { type: 'string', title: '款项类型', enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'], default: 1, readOnly: true },
      delivery_company_id: { type: 'string', title: '配送公司' },
      operator_id: { type: 'string', title: '业务员' },
      memo: { type: 'string', title: '付款原因' },
      bank_account: { type: 'string', title: '付款单位开户名' },
      bank_deposit: { type: 'string', title: '付款单位开户行' },
      bank_no: { type: 'string', title: '付款单位银行账号' },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'kx_type',
      'delivery_company_id',
      'operator_id',
      'memo',
      'bank_deposit',
      'bank_account',
      'bank_no'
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
    $kx_type: {
      widget: 'select',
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
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $bank_deposit: {
      placeholder: '请填写付款单位开户行',
    },
    $bank_account: {
      placeholder: '请填写付款单位开户名',
    },
    $bank_no: {
      placeholder: '请填写付款单位银行账号',
      validator: (value: string) => {
        return isNum(value);
      }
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
      this._transfersService.getYfkDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.kx_type.readOnly = true;
          this.schema.properties.delivery_company_id.readOnly = true;
          this.schema.properties.operator_id.readOnly = true;
        }
        this._transfersService.yfkView(this.record.id).subscribe(res => {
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

  save(value: TransferYfkForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._transfersService.yfkEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.yfkAdd(value).subscribe((res) => {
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
