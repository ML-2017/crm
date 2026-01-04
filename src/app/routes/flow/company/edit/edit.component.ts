import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowAliasCompany } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/company.select';

@Component({
  selector: 'app-flow-company-edit',
  templateUrl: './edit.component.html',
})
export class FlowCompanyEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      delivery_company_id: { type: 'string', title: '商业公司'},
      alias_name: { type: 'string', title: '商业公司曾用名' },
    },
    required: [
      'delivery_company_id',
      'alias_name',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({params: {is_valid: 1}, attr: 'company'})
    },
    $alias_name: {
      placeholder: '请填写商业公司曾用名',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._flowService.viewAliasCompany(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
      this.readOnlys = ['delivery_company_id'];
    }
    this.setFromReadOnlys(this.schema);
  }

  /**
   * 提交
   * @param {FlowAliasCompany} value
   */
  save(value: FlowAliasCompany) {
    if (this.record.id > 0) {
      this._flowService.editAliasCompany(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addAliasCompany(value).subscribe((res) => {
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
