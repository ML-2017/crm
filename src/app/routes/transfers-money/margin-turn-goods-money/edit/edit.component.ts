import { Component, OnInit, AfterViewInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { TransfersService } from '../../../../service/transfers.service';
import { TransferBzhForm } from '../../../../interface/from.interface';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { filterFundSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-transfers-money-margin-turn-goods-money-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyMarginTurnGoodsMoneyEditComponent extends BaseForm implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  /** 是否从保证金进入 */
  bondTo: boolean = false;

  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      delivery_company_id: { type: 'string', title: '配送公司' },
      operator_id: { type: 'string', title: '业务员' },
      amount: { type: 'number', title: '金额' },
      memo: { type: 'string', title: '转款原因' },
      is_tg: { type: 'string', title: '推广保证ID', default: 0 },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'delivery_company_id',
      'operator_id',
      'memo',
      'is_tg'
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
        this.sf.setValue('/operator_id', null);
        this.setFormQueryParams(value);
      }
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
    }
    if (this.record.id > 0) {
      this.ui.$amount.hidden = true;
      this.schema.properties.sys_company_id.readOnly = true;
      this._transfersService.getBzhDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.delivery_company_id.readOnly = true;
          this.schema.properties.operator_id.readOnly = true;
        }
        this._transfersService.BzhView(this.record.id).subscribe((res) => {
          if (res.code === 0) {
            this.i = res.data;
            this.setFormQueryParams(this.deepGet(res.data, 'sys_company.id'));
          }
        });
      });
    } else if (!this.bondTo) {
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

  save(value: TransferBzhForm) {
    if (this.record.id > 0) {
      this._transfersService.bzhEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.bzhAdd(value).subscribe((res) => {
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
