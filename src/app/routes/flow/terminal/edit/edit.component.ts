import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { last } from 'lodash';
import { RegionService } from '../../../../service/region.service';
import { FlowService } from '../../../../service/flow.service';
import { FlowAliasTerminal } from '../../../../interface/from.interface';
import { terminalConfig, aliasCompanyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-terminal-edit',
  templateUrl: './edit.component.html',
})
export class FlowTerminalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      terminal_id: { type: 'string', title: '终端' },
      terminal_type: { type: 'string', title: '终端类型' },
      alias_name: { type: 'string', title: '终端别名' },
      district_id: { type: 'string', title: '终端省市县' },
      delivery_company_id: { type: 'string', title: '商业公司' },
      company_uf_code: { type: 'string', title: '商业公司编码' },
    },
    required: [
      'terminal_id',
      'alias_name',
      'district_id',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig({params: {status: 1}, attr: 'terminal'}),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/district_id', [first.province_id, first.city_id, first.district_id]);
          this.sf.setValue('/terminal_type', first.type_name);
        }
      }
    },
    $terminal_type: {
      placeholder: '请填写终端类型',
    },
    $alias_name: {
      placeholder: '请填写终端别名',
    },
    $district_id: {
      widget: 'cascader',
      showSearch: true,
      allowClear: true,
      placeholder: '请选择终端省市县',
      asyncData: (node) => this._region.getDistrictCascadeOptions().toPromise().then((data) => {
        node.children = data;
      }),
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
    private _region: RegionService,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._flowService.viewAliasTerminal(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
    this.readOnlys = ['terminal_type', 'district_id', 'company_uf_code'];
    this.setFromReadOnlys(this.schema);
  }

  /**
   * 提交
   * @param {FlowAliasTerminal} value
   */
  save(value: FlowAliasTerminal) {
    value.district_id = last(value.district_id);
    if (this.record.id > 0) {
      this._flowService.editAliasTerminal(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addAliasTerminal(value).subscribe((res) => {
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
