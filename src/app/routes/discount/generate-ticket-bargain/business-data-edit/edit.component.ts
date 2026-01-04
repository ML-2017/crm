import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { aliasCompanyConfig } from '../../../../selects/index.select';
import { FlowAliasCompany } from '../../../../interface/from.interface';
@Component({
  selector: 'app-discount-generate-ticket-bargain-business-data-edit',
  templateUrl: './edit.component.html',
})
export class DiscountGenerateTicketBargainBusinessDataEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      delivery_company_id: { type: 'string', title: '商业公司' },
      alias_name: { type: 'string', title: '商业公司曾用名', readOnly: true },
    },
    required: ['delivery_company_id', 'alias_name'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 25 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({ params: { is_my: 1 }, attr: 'company' }),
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

  ngOnInit(): void { }

  /**
   * 提交
   */
  save(value: FlowAliasCompany) {
    this._flowService.addAliasCompany(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
