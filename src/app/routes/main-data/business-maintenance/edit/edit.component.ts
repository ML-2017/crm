import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { MainDataService } from '../../../../service/main-data.service';
import { BusinessMaintenanceForm } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/company.select';

@Component({
  selector: 'app-business-maintenance-edit',
  templateUrl: './edit.component.html',
})
export class MainDataBusinessMaintenanceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  name: ''
  schema: SFSchema = {
    properties: {
      second_delivery_company_id: { type: 'string', title: '二级商业公司' },
      delivery_company_id: { type: 'string', title: '一级商业公司' },
      goods_scope: { type: 'string', title: '产品范围', enum: [{ label: '指定产品', value: 1 }, { label: '全产品', value: 2 }], default: 1 },
    },
    required: [
      'second_delivery_company_id',
      'delivery_company_id',
      'goods_scope'
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择一级商业公司',
      config: aliasCompanyConfig({ params: { is_valid: 1 }, attr: 'delivery_company' })
    },
    $second_delivery_company_id: {
      placeholder: '请选择二级商业公司',
      widget: 'select-modal',
      config: aliasCompanyConfig({ params: { is_valid: 1 }, attr: 'second_delivery_company' }),
    },
    $goods_scope: {
      widget: 'radio',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._mainDataService.businessMaintenanceView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          let data = res.data
          data.delivery_company = {
            id: data.delivery_company_id,
            name: data.delivery_company_name,
          }
          data.second_delivery_company = {
            id: data.second_delivery_company_id,
            name: data.name,
          }
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {BusinessMaintenanceForm} value
   */
  save(value: BusinessMaintenanceForm) {
    if (this.record.id > 0) {
      this._mainDataService.businessMaintenanceEdit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._mainDataService.businessMaintenanceAdd(value).subscribe((res) => {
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
