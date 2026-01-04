import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { intersetRateForm } from '../../../../interface/from.interface';
import { ObtainService } from '../../../../service/obtain.service';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-obtain-interset-rate-edit',
  templateUrl: './edit.component.html',
})
export class ObtainIntersetRateEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      type: { type: 'string', title: '借支类型', enum: this.cacheService.getNone('ddl')['JZ_TYPE'] },
      months: { type: 'number', title: '宽限期(月)', default: 0 },
      rate: { type: 'number', title: '利率' },
      remark: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      'type',
      'months',
      'rate'
    ],
  };

  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择所属公司'
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择借支类型'
    },
    $months: {
      placeholder: '请填写宽限期(月)'
    },
    $rate: {
      placeholder: '利率'
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public obtainService: ObtainService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.schema.properties.type.readOnly = true;
      this.obtainService.viewIntersetRate(this.record.id).subscribe(res => (this.i = res.data));
    }
  }

  save(value: intersetRateForm) {
    if (this.record.id > 0) {
      this.obtainService.editIntersetRate(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.obtainService.addIntersetRate(value).subscribe((res) => {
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
