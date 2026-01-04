import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { ddlService } from '../../../../service/ddl.service';
import { NccService } from '../../../../service/ncc.service';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-group-company-edit',
  templateUrl: './edit.component.html',
})
export class GroupCompanyEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      alias: { type: 'string', title: '别名' },
      organize_id: { type: 'string', title: 'ERP所属公司' },
    },
    required: ['organize_id', 'alias'],
  };

  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $alias: {
      placeholder: '请填写别名',
    },
    $organize_id: {
      placeholder: '请选择ERP所属公司',
      widget: 'select',
      showSearch: true,
      asyncData: () => this._nccService.nccOrganizeSelect(),
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _ddl: ddlService,
    private _nccService: NccService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._ddl.companyView(this.record.id).pipe(
        map((m) => {
          m.data.organize_id = this.deepGet(m.data, 'organize.id');
          return m;
        })
      ).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._ddl.companyEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
