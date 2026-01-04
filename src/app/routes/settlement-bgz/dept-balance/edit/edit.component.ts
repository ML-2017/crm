import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-dept-balance-edit',
  templateUrl: './edit.component.html',
})
export class SettlementDeptBalanceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
      },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['DEPT_BALANCE_DTL_TYPE'] },
      money: { type: 'number', title: '金额' },
      js_form_id: { type: 'string', title: '结算单ID' },
    },
    required: ['sys_company_id', 'dept_id', 'type', 'money', 'js_form_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      allowClear: true,
    },
    $dept_id: {
      widget: 'tree-select',
      placeholder: '选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
      allowClear: true,
    },
    $type: {
      widget: 'select',
      placeholder: '请选择类型',
    },
    $money: {
      placeholder: '请填写金额',
    },
    $js_form_id: {
      placeholder: '请填写结算单号',
      visibleIf: {
        type: (value: any) => {
          return value === 2;
        }
      }
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    // if (this.record.id > 0)
    // this._settlementApplyBgzService.get(`/user/${this.record.id}`).subscribe(res => (this.i = res));
  }

  save(value: any) {
    this._settlementApplyBgzService.deptBalanceAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
