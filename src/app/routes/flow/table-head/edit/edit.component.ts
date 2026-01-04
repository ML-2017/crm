import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowAliasTableHead } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/company.select';

@Component({
  selector: 'app-flow-table-head-edit',
  templateUrl: './edit.component.html',
})
export class FlowTableHeadEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      origin_header: { type: 'string', title: '原始表头'},
      stander_header: {
        type: 'string',
        title: '标准表头名称',
        enum: this.cacheService.getNone('ai_header')
      },
      delivery_company_id: { type: 'string', title: '商业公司' },
      company_uf_code: { type: 'string', title: '商业公司编码' },
    },
    required: [
      'origin_header',
      'stander_header',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $origin_header: {
      placeholder: '请填写原始表头',
    },
    $stander_header: {
      widget: 'select',
      allowClear: true,
      placeholder: '请填写标准表头名称',
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({params: {is_valid: 1}, attr: 'company'}),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/company_uf_code', first.code || first.uf_code);
        }
      }
    },
    $company_uf_code: {
      placeholder: '请填写商业公司编码',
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
      this._flowService.viewAliasHeader(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
      this.readOnlys = ['stander_header', 'delivery_company_id', 'company_uf_code'];
    }
    this.setFromReadOnlys(this.schema);
  }

  /**
   * 提交
   * @param {FlowAliasTableHead} value
   */
  save(value: FlowAliasTableHead) {
    if (this.record.id > 0) {
      this._flowService.editAliasHeader(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addAliasHeader(value).subscribe((res) => {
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
