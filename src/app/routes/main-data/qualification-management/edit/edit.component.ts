import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CacheService } from '@delon/cache';
import { first } from 'lodash';
import { SFSchema, SFUISchema } from '@delon/form';
import { MainDataService } from '../../../../service/main-data.service';
import { regionExcision, mergeAttribute } from '../../../../utils/utils';
import { CustomerForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { tels } from '../../../../utils/form-validator';

@Component({
  selector: 'app-qualification-management-edit',
  templateUrl: './edit.component.html',
})
export class QualificationManagementEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      dept_id: {
        type: 'string',
        title: '所属部门',
        enum: this.cacheService.getNone('dept'),
      },
      reg_date: { type: 'string', title: '登记日期' },
      app_date: { type: 'string', title: '审批日期' },
      name: { type: 'string', title: '业务员' },
      province_id: {
        type: 'string',
        title: '省份',
        enum: this._cacheService.getNone('province'),
      },
      promoter_name: { type: 'string', title: '推广人姓名' },
      promoter_phone: { type: 'string', title: '电话' },
      promoter_company: { type: 'string', title: '推广公司全称' },
      establish_date: { type: 'string', title: '成立日期' },
      legal_person: { type: 'string', title: '法人代表姓名' },
      wechat: { type: 'string', title: '法人微信' },
      company_tel: { type: 'string', title: '法人电话' },
      status: { type: 'string', title: '状态', enum: [{ label: '启用', value: 1 }, { label: '禁用', value: 0 }], default: 1 },
      remarks: { type: 'string', title: '备注' },
    },
    required: ['app_date', 'name', 'promoter_name', 'promoter_company'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $dept_id: {
      showSearch: true,
      allowClear: true,
      placeholder: '请选择部门',
      widget: 'tree-select',
      dropdownStyle: { height: '60vh' },
      defaultExpandAll: false,
      defaultExpandedKeys: [1, 27, 38, 56, 99, 172, 304],
    },
    $reg_date: {
      widget: 'date',
      placeholder: '请选择登记日期',
    },
    $app_date: {
      widget: 'date',
      placeholder: '请选择审批日期',
    },
    $name: { placeholder: '请填写业务员姓名' },
    $province_id: {
      placeholder: '请选择所属省份',
      widget: 'select',
      allowClear: true,
    },
    $promoter_name: { placeholder: '请填写推广人姓名' },
    $promoter_phone: {
      placeholder: '请填推广人电话',
      // validator: (value: string) => {
      //   return tels(value);
      // },
    },
    $promoter_company: { placeholder: '请填写推广公司全称' },
    $establish_date: {
      widget: 'date',
      placeholder: '请选择成立日期',
    },
    $legal_person: { placeholder: '请填写法人姓名' },
    $wechat: { placeholder: '请填写法人微信' },
    $company_tel: {
      placeholder: '请填法人电话',
      // validator: (value: string) => {
      //   return tels(value);
      // },
    },
    $status: {
      widget: 'radio',
    },
    $remarks: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _modalService: NzModalService,
    private _cacheService: CacheService,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._mainDataService.getPromoterCmaf(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {CustomerForm} value
   */
  save(value: CustomerForm) {
    if (this.record.id > 0) {
      this._mainDataService
        .editPromoterCmaf(this.record.id, value)
        .subscribe(res => {
          if (res.code === 0) {
            this.nzmodal.close(true);
          }
        });
    } else {
      this._mainDataService.addPromoterCmaf(value).subscribe(res => {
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
