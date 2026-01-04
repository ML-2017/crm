import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { ObtainService } from '../../../../service/obtain.service';
import { transferUserConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-obtain-jzdlb-update-creator',
  templateUrl: './update-creator.component.html',
})
export class ObtainJzdlbUpdateCreatorComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      user_id: { type: 'string', title: '区域经理' },
    },
    required: [
      'user_id',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $user_id: {
      widget: 'select-modal',
      placeholder: '请选择区域经理',
      config: transferUserConfig({ params: {} }),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public obtainService: ObtainService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$user_id.config.params.sys_company_id = this.i.sys_company_id;
  }

  save(value: any) {
    let params = {
      ids: this.i.ids,
      user_id: value.user_id
    }
    this.obtainService.updateManager(params).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });

  }

  close() {
    this.modal.destroy();
  }
}
