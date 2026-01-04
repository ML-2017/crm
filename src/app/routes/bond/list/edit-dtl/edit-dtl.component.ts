import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettingsService } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { BondService } from '../../../../service/bond.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { companyConfig, userConfig } from '../../../../selects/index.select';
import { BondDtlForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-bond-list-edit-dtl',
  templateUrl: './edit-dtl.component.html',
})
export class BondListEditDtlComponent extends BaseForm implements OnInit {
  record: any = {};
  /** 主单ID */
  mainNo: any = {};

  i: any;
  schema: SFSchema = {
    properties: {
      deal_time: { type: 'string', title: '交易日期', default: new Date() },
      source_type: {
        type: 'string',
        title: '来源',
        enum: this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'].filter(v => v.value == 1 || v.value == 7), default: 1,
      },
      status: { type: 'string', title: '状态', enum: [{ label: '已生效', value: 1 }, { label: '未生效', value: 0 }], default: 0, readOnly: true },
      money: { type: 'number', title: '金额' },
      manager_id: { type: 'string', title: '区域经理' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      real_payee: { type: 'string', title: '实际打款人' },
      dk_code: { type: 'string', title: '到款编号' },
      account: { type: 'string', title: '账号', enum: this.cacheService.getNone('ddl')['BOND.BANK'] },
      agreement: { type: 'string', title: '协议编号' },
      begin_time: { type: 'string', title: '生效日期' },
      end_time: { type: 'string', title: '失效日期' },
      memo: { type: 'string', title: '备注' },
    },
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $deal_time: {
      widget: 'date',
      placeholder: '请选交易日期',
    },
    $source_type: {
      widget: 'select',
      placeholder: '请选择来源',
      allowClear: true,
      change: (value) => {
        this.setRequired(value);
      },
    },
    $status: {
      widget: 'select',
      placeholder: '请选择状态',
      allowClear: true,
    },
    $money: {
      placeholder: '请填写金额',
    },
    $manager_id: {
      widget: 'select-modal',
      placeholder: '请选择区域经理',
      config: userConfig({ params: {}, attr: 'manager' }),
    },
    $delivery_company_id: {
      widget: 'select-modal',
      config: companyConfig({
        params: { disabled: 1 },
        attr: 'company',
        filterId: 'id',
        filterName: 'name'
      })
    },
    $real_payee: {
      placeholder: '请填写实际打款人',
    },
    $dk_code: {
      placeholder: '请填写到款编号',
    },
    $account: {
      widget: 'select',
      placeholder: '请选择账号',
      allowClear: true,
    },
    $agreement: {
      placeholder: '请填写协议编号',
    },
    $begin_time: {
      widget: 'date',
      placeholder: '请选生效日期',
    },
    $end_time: {
      widget: 'date',
      placeholder: '请选失效日期',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public settingsService: SettingsService,
    public bondService: BondService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$manager_id.config.params.sys_company_id = this.mainNo.sys_company_id;
    if (this.record.id > 0) {
      this.bondService.viewDtl(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          res.data.manager_id = Number(res.data.manager_id)
          res.data.manager = {
            id: res.data.manager_id,
            name: res.data.manager_name
          }
          this.i = res.data;
          if (res.data.status === 1) {
            this.schema.properties.status.readOnly = false;
          }
          setTimeout(() => {
            this.setRequired(res.data.source_type);
          }, 100);
        }
      });
    } else {
      setTimeout(() => {
        this.setRequired(1);
      }, 100);
    }
  }

  /** 设置必填 */
  setRequired(value): void {
    if (value == 7) {
      this.sf.setValue('/status', 1);
    } else if (value == 1) {
      this.sf.setValue('/status', 0);
      this.schema.required = ['dept_id', 'money', 'source_type', 'status', 'deal_time', 'real_payee', 'memo'];
    }
    if (value != 1) {
      this.schema.required = ['dept_id', 'money', 'source_type', 'status', 'deal_time'];
    }
    const v = this.sf.value;
    if (!v.deal_time) {
      v.deal_time = null;
    }
    if (!v.begin_time) {
      v.begin_time = null;
    }
    if (!v.end_time) {
      v.end_time = null;
    }
    this.sf.formData = v;
    this.sf.refreshSchema();
    this.sf.setValue('/source_type', value);
  }

  save(value: BondDtlForm) {
    value = this.removeObjEmptyValue(this.filterAttribute(value));
    value.tg_bond_id = this.mainNo.id;
    if (this.record.id > 0) {
      this.bondService.editDtl(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.bondService.addDtl(value).subscribe((res) => {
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
