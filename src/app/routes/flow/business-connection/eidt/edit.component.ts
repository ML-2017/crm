import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowAliasCompany } from '../../../../interface/from.interface';
import { aliasCompanyConfig } from '../../../../selects/company.select';
import { userConfig } from '../../../../selects/user.select';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { format } from 'date-fns';
@Component({
  selector: 'app-flow-business-connection-edit',
  templateUrl: './edit.component.html',
})
export class FlowBusinessConnectionEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      delivery_company_id: { type: 'string', title: '商业公司' },
      source: { type: 'string', title: '采集供应商', enum: this.cacheService.getNone('ddl')['DELIVERY_SYNC_SOURCE'] },
      psi_start_month: { type: 'string', title: '进销存台账开始月份', default: format(new Date(), 'YYYY-MM'), },
      dept_business_ids: { type: 'string', title: '部门' },
      type: {
        type: 'string',
        title: '直连方式',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.TYPE'],
      },
      person_id: { type: 'string', title: '商务负责人' },
      step: {
        type: 'string',
        title: '直连进度',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_MANAGE.STEP'],
      },
      remark: { type: 'string', title: '备注' },
    },
    required: ['delivery_company_id', 'source', 'psi_start_month', 'dept_business_ids', 'type', 'person_id', 'step'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 150,
      grid: { span: 24 },
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({ params: { is_valid: 1 }, attr: 'company' }),
    },
    $type: {
      widget: 'select',
      placeholder: '请选择直连方式',
      allowClear: true,
    },
    $person_id: {
      widget: 'select-modal',
      placeholder: '请选择商务负责人',
      config: userConfig({ attr: 'user', params: {} }),
    },
    $source: {
      widget: 'select',
      placeholder: '请选择采集供应商',
      allowClear: true,
    },
    $psi_start_month: {
      widget: 'date',
      mode: 'month',
      placeholder: '请选择进销存台账开始月份',
    },
    $dept_business_ids: {
      placeholder: '请选择部门',
      widget: 'tree-select',
      defaultExpandAll: true,
      allowClear: true,
      multiple: true,
      dropdownStyle: { height: '60vh', 'overflow-y': 'auto' },
      asyncData: () => {
        return this._businessGroup.getTreeOptions();
      },
    },
    $step: {
      widget: 'select',
      placeholder: '请选择直连进度',
      allowClear: true,
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 6, maxRows: 10 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
    public _businessGroup: BusinessGroupService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._flowService.viewCompMange(this.record.id).subscribe(res => {
        if (res.code === 0) {
          res.data['dept_business_ids'] = res.data.dept_business.map(m => m.id)
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   * @param {FlowAliasCompany} value
   */
  save(value: FlowAliasCompany) {
    if (this.record.id > 0) {
      this._flowService.editCompManage(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addCompManage(value).subscribe(res => {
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
