import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { head } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { TransferHzbForm } from '../../../../interface/from.interface';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';
import { filterFundSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-transfers-money-goods-money-turn-margin-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyGoodsMoneyTurnMarginEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      delivery_company_id: { type: 'string', title: '配送公司' },
      operator_id: { type: 'string', title: '业务员' },
      amount_tg: { type: 'number', title: '推广保证金' },
      memo: { type: 'string', title: '转款原因' },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'delivery_company_id',
      'operator_id', 'memo'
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
    $amount_tg: {
      hidden: true,
      placeholder: '请填写推广保证金额',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 4, maxRows: 6 },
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
      this._transfersService.getHzbDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.delivery_company_id.readOnly = true;
          this.schema.properties.operator_id.readOnly = true;
        }
        this._transfersService.hzbView(this.record.id).subscribe((res) => {
          if (res.code === 0) {
            this.i = res.data;
            this.setFormQueryParams(this.deepGet(res.data, 'sys_company.id'));
            this.schema.properties.amount_tg.maximum = this.i.amount;
            this.schema.properties.amount_tg.description = `当前可用金额 ${this.i.amount}`;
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

  save(value: TransferHzbForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._transfersService.hzbEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.hzbAdd(value).subscribe((res) => {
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
