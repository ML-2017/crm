import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowCalculateUnit } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-calculate-unit-edit',
  templateUrl: './edit.component.html',
})
export class FlowCalculateUnitEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      unit_name: { type: 'string', title: '计量单位'},
      alias_name: { type: 'string', title: '计量单位别名' },
      delivery_company_id: { type: 'string', title: '商业公司' },
      company_uf_code: { type: 'string', title: '商业公司编码' },
    },
    required: [
      'unit_name',
      'alias_name',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $unit_name: {
      placeholder: '请填写计量单位',
    },
    $alias_name: {
      placeholder: '请填写计量单位别名',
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
      this._flowService.viewAliasUnit(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
      this.readOnlys = ['unit_name', 'delivery_company_id', 'company_uf_code'];
    } else {
      this.readOnlys = ['company_uf_code'];
    }
    this.setFromReadOnlys(this.schema);
  }

  /**
   * 提交
   * @param {FlowCalculateUnit} value
   */
  save(value: FlowCalculateUnit) {
    if (this.record.id > 0) {
      this._flowService.editAliasUnit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addAliasUnit(value).subscribe((res) => {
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
