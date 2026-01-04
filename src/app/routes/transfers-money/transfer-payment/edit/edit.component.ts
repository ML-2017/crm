import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { head } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { companyConfig, ufCustomerConfig, ufUserConfig } from '../../../../selects/index.select';
import { TransferYzkForm } from '../../../../interface/from.interface';
import { filterFundSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-transfers-money-transfer-payment-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyTransferPaymentEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  managerId: number
  /** 转出单位 */
  companyFrom: any[] = [];
  /** 转入单位 */
  companyTo: any[] = [];
  /** 转出客户 */
  customerFrom: any[] = [];
  /** 转入客户 */
  customerTo: any[] = [];

  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterFundSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      kx_type: { type: 'string', title: '款项类型', enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'] },
      manager_id_from: { type: 'string', title: '转出区域经理' },
      manager_id_to: { type: 'string', title: '转入区域经理' },
      delivery_company_id_from: { type: 'string', title: '转出单位' },
      delivery_company_id_to: { type: 'string', title: '转入单位' },
      operator_id_from: { type: 'string', title: '转出业务员' },
      operator_id_to: { type: 'string', title: '转入业务员' },
      memo: { type: 'string', title: '转款原因' },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'delivery_company_id_from',
      'delivery_company_id_to',
      'operator_id_from',
      'operator_id_to',
      'manager_id_from',
      'manager_id_to',
      'memo'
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
        this.sf.setValue('/delivery_company_id_from', null);
        this.sf.setValue('/delivery_company_id_to', null);
        this.sf.setValue('/operator_id_from', null);
        this.sf.setValue('/operator_id_to', null);
        this.setFormQueryParams(value);
        let id = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[value] ? this.settingsService.user.uf_managers[value].manager_id : null;
        let name = this.settingsService.user.uf_managers && this.settingsService.user.uf_managers[value] ? this.settingsService.user.uf_managers[value].manager.name : null;
        this.managerId = id
        this.ui.$operator_id_to.config.params.manager_id = id;
        this.sf.setValue('/manager_id_from', name);
        this.sf.setValue('/manager_id_to', name);
      },
    },
    $dk_type: {
      widget: 'select',
      placeholder: '请选择到款方式',
    },
    $kx_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择款项类型',
    },
    $delivery_company_id_from: {
      widget: 'select-modal',
      placeholder: '请选择转出单位',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: companyConfig({ params: { disabled: 1 }, attr: 'company_from' }),
    },
    $delivery_company_id_to: {
      widget: 'select-modal',
      placeholder: '请选择转入单位',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: companyConfig({ params: { disabled: 1 }, attr: 'company_to' }),
    },
    $operator_id_from: {
      widget: 'select-modal',
      placeholder: '请选择转出业务员',
      config: ufCustomerConfig({
        attr: 'operator_from',
        params: {}
      }),
      visibleIf: {
        manager_id_from: (value) => {
          return !!value;
        },
        sys_company_id: (value) => {
          return value;
        }
      }
    },
    $operator_id_to: {
      widget: 'select-modal',
      placeholder: '请选择转入业务员',
      config: ufCustomerConfig({
        attr: 'operator_to',
        params: {}
      }),
      visibleIf: {
        manager_id_to: (value) => {
          return !!value;
        },
        sys_company_id: (value) => {
          return value;
        }
      }
    },
    $manager_id_from: {
      widget: 'select-modal',
      placeholder: '请选择区转出域经理',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: ufUserConfig({ params: {}, attr: 'cst_from' }),
    },
    $manager_id_to: {
      widget: 'select-modal',
      placeholder: '请选择区转入域经理',
      visibleIf: {
        sys_company_id: (value) => {
          return value;
        }
      },
      config: ufUserConfig({ params: {}, attr: 'cst_to' }),
      change: (item) => {
        this.ui.$operator_id_to.config.params.manager_id = this.deepGet(head(item), 'id');
      }
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写转款原因',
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
      this._transfersService.getYzkDtlList({ main_id: this.record.id }).subscribe((res) => {
        if (res.code === 0 && res.data.length > 0) {
          this.schema.properties.dk_type.readOnly = true;
          this.schema.properties.kx_type.readOnly = true;
          this.schema.properties.delivery_company_id_from.readOnly = true;
          this.schema.properties.operator_id_from.readOnly = true;
          this.schema.properties.manager_id_from.readOnly = true;
        }
        this._transfersService.yzkView(this.record.id).subscribe((res) => {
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
    this.ui.$delivery_company_id_from.config.params.sys_company_id = sysCompanyId;
    this.ui.$delivery_company_id_to.config.params.sys_company_id = sysCompanyId;
    this.ui.$manager_id_from.config.params.sys_company_id = sysCompanyId;
    this.ui.$manager_id_to.config.params.sys_company_id = sysCompanyId;
    this.ui.$operator_id_from.config.params.sys_company_id = sysCompanyId;
    this.ui.$operator_id_to.config.params.sys_company_id = sysCompanyId;
  }

  /** 检测转出,转入单位; 转出,转入业务员; 转出,转入区域经理是否一致 */
  get equalFieldAlike(): boolean {
    const value = this.deepGet(this.sf, 'value');
    if (value && this.sf.valid) {
      return value.delivery_company_id_from == value.delivery_company_id_to &&
        value.operator_id_from == value.operator_id_to &&
        value.manager_id_from == value.manager_id_to;
    } else {
      return false;
    }
  }

  save(value: TransferYzkForm) {
    value = this.filterAttribute(value);
    if (!Number.isFinite(value.manager_id_from)) {
      value.manager_id_from = this.managerId
    }
    if (!Number.isFinite(value.manager_id_to)) {
      value.manager_id_to = this.managerId
    }
    if (this.record.id > 0) {
      this._transfersService.yzkEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._transfersService.yzkAdd(value).subscribe((res) => {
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
