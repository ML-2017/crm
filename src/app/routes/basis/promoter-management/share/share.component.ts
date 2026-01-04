import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { SFSchema, SFUISchema } from '@delon/form';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { PromoterShareForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { userConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-promoter-management-share',
  templateUrl: './share.component.html',
})
export class BasisPromoterManagementShareComponent extends BaseForm implements OnInit {
  i: any;

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '姓名' },
      mobile: { type: 'string', title: '手机号' },
      id_card: { type: 'string', title: '身份证号码' },
      user_id: { type: 'string', title: '共享用户' },
    },
    required: ['user_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 }
    },
    $name: {
      widget: 'text'
    },
    $mobile: {
      widget: 'text'
    },
    $id_card: {
      widget: 'text'
    },
    $user_id: {
      placeholder: '请选择共享用户',
      widget: 'select-modal',
      config: userConfig({ params: { status: 1 } }),
    }
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _promoterManage: PromoterManagementService
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 共享推广人
   * @param {PromoterShareForm} value
   */
  save(value: PromoterShareForm): void {
    this._promoterManage.promoterShare(value).subscribe(res => {
      if (res.code === 0) {
        this.nzmodal.close(true);
      }
    });
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
