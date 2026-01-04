import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { ddlService } from '../../../../service/ddl.service';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-ddl-edit',
  templateUrl: './edit.component.html',
})
export class DdlEditComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '中文名称' },
      keyword: { type: 'string', title: '键', maxLength: 45 },
      extra_value: { type: 'string', title: '附加值' },
      value: { type: 'number', title: '值' },
      is_active: { type: 'string', title: '是否启用', enum: [{label: '启用', value: 1}, {label: '禁用', value: 0}], default: '1' },
      weight: { type: 'number', title: '权重', default: 100 },
    },
    required: ['name', 'keyword', 'value', 'weight'],
  };

  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $is_active: {
      widget: 'radio',
    }
  }

  constructor(
    private nzmodal: NzModalRef,
    public http: _HttpClient,
    private _injector: Injector,
    private _ddl: ddlService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if(this.record.id > 0) {
      this._ddl.view(this.record.id).subscribe(res => (this.i = res.data));
    }
  }

  save(value: any) {
    if(this.record.id > 0) {
      this._ddl.edit(this.record.id, value).subscribe((res) => {
        this.nzmodal.close(true);
      });
    } else {
      this._ddl.add(value).subscribe((res) => {
        this.nzmodal.close(true);
      });
    }
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
