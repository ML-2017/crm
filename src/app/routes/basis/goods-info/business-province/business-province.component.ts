import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BaseForm } from '../../../base-form';
import { SetProvinceForm } from '../../../../interface/from.interface';
import { NzMessageService } from 'ng-zorro-antd';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ModalHelper } from '@delon/theme';
import { cloneDeep } from 'lodash';
@Component({
  selector: 'app-basis-dept-goods-business-province',
  templateUrl: './business-province.component.html',
})
export class BasisGoodsInfoBusinessProvinceComponent extends BaseForm implements OnInit {
  confirmModal?: NzModalRef; // For testing by now
  record: any = {};
  i: any;
  sys_company_id: number
  modalHelper: ModalHelper;
  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      control_province_list: { type: 'string', title: '指定省份', enum: this.cacheService.getNone('province') },
    },
    required: [
      'control_province_list'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $control_province_list: {
      placeholder: '请选择指定省份',
      widget: 'select',
      showSearch: true,
      mode: 'multiple',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _goodsService: GoodsService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.province_list.length > 0) {
      this.i.control_province_list = this.record.province_list.map(obj => obj.id);
    }
  }

  /**
   * 提交
   * @param {SetProvinceForm} value
   */
  save(value: SetProvinceForm) {
    let params = cloneDeep(value);
    params.control_province_list = params.control_province_list
      ? params.control_province_list.join(',')
      : null;
    this._goodsService.setProvince(this.record.id, params).subscribe(res => {
      this.modal.close(true);
    });
  }

  close() {
    this.modal.destroy();
  }
}
