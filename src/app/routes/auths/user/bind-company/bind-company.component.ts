import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { UserService } from '../../../../service/user.service';


@Component({
  selector: 'app-user-bind-company',
  templateUrl: './bind-company.component.html',
})
export class UserBindCompanyComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      company_ids: { type: 'string', title: '所属公司', enum: this.cacheService.getNone('companies') },
    },
    required: ['company_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $company_ids: {
      widget: 'select',
      mode: 'multiple',
      placeholder: '选择所属公司',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _userService: UserService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._userService.view(this.record.id).subscribe(res => (this.i = res.data));
  }

  save(value: any) {
    this._userService.bindUserCompany(this.record.id, value.company_ids).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
