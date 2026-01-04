import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { SFSchema, SFUISchema } from '@delon/form';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { PromoterFavorForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { idCard } from '../../../../utils/form-validator';

@Component({
  selector: 'app-basis-promoter-management-favor',
  templateUrl: './favor.component.html',
})
export class BasisPromoterManagementFavorComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '姓名' },
      id_card: { type: 'string', title: '身份证号码' },
    },
    required: ['id_card'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 }
    },
    $name: {
      placeholder: '请填写推广人名称',
      widget: 'text'
    },
    $id_card: {
      placeholder: '请填写身份证号',
      validator: idCard,
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _modalService: NzModalService,
    private _cacheService: CacheService,
    private _promoterManage: PromoterManagementService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.i = this.record;
  }

  /**
   * @param {PromoterFavorForm} value
   */
  save(value: PromoterFavorForm): void {
    delete value.name;
    this._promoterManage.promoterFavor(value).subscribe(res => {
      if (res.code === 0) {
        this.nzmodal.close(true);
      }
    });
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
