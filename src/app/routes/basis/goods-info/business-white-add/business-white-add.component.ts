import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BaseForm } from '../../../base-form';
import { GoodDgCompanyForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd/modal';
import { companyConfig } from '../../../../selects/index.select';
@Component({
  selector: 'app-basis-dept-goods-business-white-add',
  templateUrl: './business-white-add.component.html',
})
export class BasisGoodsInfoBusinessWhiteAddComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  sys_company_id: number
  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      delivery_company_ids: { type: 'string', title: '商业配送公司' },
    },
    required: ['delivery_company_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $delivery_company_ids: {
      widget: 'select-modal',
      placeholder: '商业配送公司',
      config: companyConfig({ params: { disabled: 0, } }, 'checkbox'),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _goodsService: GoodsService,
    private _modal: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$delivery_company_ids.config.params['sys_company_id'] = this.sys_company_id;
  }

  /**
   * 提交
   * @param {GoodDgCompanyForm} value
   */
  save(value: GoodDgCompanyForm) {
    this._goodsService.addGoodDgCompany(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }

}
