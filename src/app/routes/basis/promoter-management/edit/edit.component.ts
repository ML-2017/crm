import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { SFSchema, SFUISchema } from '@delon/form';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { PromoterForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { idCard } from '../../../../utils/form-validator';
import { customerConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-basis-promoter-management-edit',
  templateUrl: './edit.component.html',
})
export class BasisPromoterManagementEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '姓名', description: '姓名不能包含空格且只能输入汉字' },
      customer_ids: { type: 'string', title: '客户' },
      province_id: { type: 'string', title: '省份', enum: this._cacheService.getNone('province') },
      mobile: { type: 'string', title: '手机号' },
      id_card: { type: 'string', title: '身份证号码' },
      status: {
        type: 'string',
        title: '状态',
        default: 1,
        enum: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
          { label: '锁定', value: 2 },
        ],
      },
    },
    required: ['name', 'customer_ids', 'province_id', 'mobile', 'id_card', 'status'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 }
    },
    $name: {
      placeholder: '请填写推广人名称',
      change: (value) => {
        // 去掉所有空格，只能输入汉字
        const removeAllSpaces = (str) => {
          return str.replace(/[^\u4e00-\u9fa5]/g, '');
        }
        if (this.sf) {
          this.sf.setValue('/name', removeAllSpaces(value));
        }
      }
    },
    $customer_ids: {
      placeholder: '请选择客户',
      widget: 'select-modal',
      config: customerConfig({
        attr: 'customers',
        params: { favor: 1 },
      }, 'checkbox'),
      change: (item) => {
        if (this.sf && !this.record.id) {
          this.sf.setValue('/province_id', this.deepGet(item[0], 'province_id'));
        }
      }
    },
    $province_id: {
      widget: 'select',
      placeholder: '请选择省份',
      allowClear: true,
    },
    $mobile: {
      placeholder: '请填写手机号',
    },
    $id_card: {
      placeholder: '请填写身份证号',
      validator: idCard,
    },
    $status: {
      widget: 'radio',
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
    if (this.record.id > 0) {
      this._promoterManage.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**
   * @param {PromoterForm} value
   */
  save(value: PromoterForm): void {
    if (this.record.id > 0) {
      this._promoterManage.editPromoter(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._promoterManage.addPromoter(value).subscribe(res => {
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
