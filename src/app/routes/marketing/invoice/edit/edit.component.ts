import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { first } from 'lodash';
import { map } from 'rxjs/operators';
import { UFService } from '../../../../service/uf.service';
import { companyConfig, ufCustomerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-invoice-edit',
  templateUrl: './edit.component.html',
})
export class MarketingInvoiceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      operator_id: { type: 'string', title: '业务员' },
      dept_id: { type: 'string', title: '部门', enum: this.cacheService.getNone('dept') },
      delivery_company_id: { type: 'string', title: '配送公司' },
      history_price: { type: 'number', title: '一级含税价' },
    },
    required: [
      'operator_id',
      'dept_id',
      'delivery_company_id'
    ]
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $operator_id: {
      placeholder: '请选择业务员',
      widget: 'select-modal',
      config: ufCustomerConfig({
        attr: 'operator',
        params: () => {
          return {
            sys_company_id: this.deepGet(this.record, 'sys_company.id')
          }
        },
      }),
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
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({
        params: () => {
          return {
            disabled: 1,
            sys_company_id: this.deepGet(this.record, 'sys_company.id'),
          }
        },
        attr: 'company',
        showTable: null,
      }),
    },
    $history_price: {
      precision: 2,
      placeholder: '请输入一级含税价',
    }
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _ufService: UFService,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
      this._ufService.getUfFhdView(this.record.id).pipe(
        map(m => {
          return m;
        }),
      ).subscribe((res) => {
        if (res.code === 0) {
          res.data.dept_id = res.data.dept ? res.data.dept.id : ''
          this.i = res.data;
        }
      });
  }

  save(value: any) {
    value = this.filterAttribute(value);
    this._salereqService.editUfSyncFhd(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
