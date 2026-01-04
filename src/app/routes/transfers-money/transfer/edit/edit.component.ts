import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { companyConfig, ufCustomerConfig, ufUserConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';


@Component({
  selector: 'app-transfers-money-transfer-edit',
  templateUrl: './edit.component.html',
})
export class TransfersMoneyTransferEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      dk_type: { type: 'string', title: '到款方式', enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'] },
      kx_type: { type: 'string', title: '款项类型', enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'] },
      operator_id: { type: 'string', title: '配送公司' },
      delivery_company_id: { type: 'string', title: '客户' },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      user_id: { type: 'string', title: '区域经理' },
      amount: { type: 'string', title: '金额' },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      'dk_type',
      'kx_type',
      'operator_id',
      'delivery_company_id',
      'dept_id',
      'user_id',
      'amount',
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
        if (this.sf.getValue('/delivery_company_id')) {
          this.sf.setValue('/delivery_company_id', null);
        }
        if (this.sf.getValue('/operator_id')) {
          this.sf.setValue('/operator_id', null);
        }
        if (this.sf.getValue('/user_id')) {
          this.sf.setValue('/user_id', null);
        }
        if (value) {
          this.ui.$operator_id.config.params.sys_company_id = value;
          this.ui.$delivery_company_id.config.params.sys_company_id = value;
          this.ui.$user_id.config.params.sys_company_id = value;
        }
      },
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
    $operator_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({ params: { disabled: 1 }, attr: 'company' }),
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: ufCustomerConfig({ attr: 'operator', params: { user_id: this.deepGet(this.settingsService, 'user.id') } }),
    },
    $dept_id: {
      widget: 'tree-select',
      defaultExpandAll: true,
      allowClear: true,
      showSearch: true,
      hideUnMatched: true,
      placeholder: '请选择部门',
      dropdownStyle: {
        height: '50vh'
      },
    },
    $user_id: {
      widget: 'select-modal',
      placeholder: '请选择区域经理',
      config: ufUserConfig({ attr: 'user', params: {} }),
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
    public transfersService: TransfersService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.transfersService.zkView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this.transfersService.zkEdit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.transfersService.zkAdd(value).subscribe(res => {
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
