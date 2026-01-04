import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { map } from 'rxjs/operators';
import { RecognitionService } from '../../../../service/recognition.service';
import { DeliveryFeeExemptForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-logistics-management-fee-exemption-edit',
  templateUrl: './edit.component.html',
})
export class LogisticsManagementFeeExemptionEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      express_company_id: { type: 'string', title: '物流信息' },
      dept_id: { type: 'string', title: '部门信息' },
      start_quantity: { type: 'number', title: '发起量(件)' },
      business_scope: { type: 'number', title: '商业范围', default: 1, enum: this.cacheService.getNone('ddl')['DELIVERY_FEE_EXEMPT.BUSINESS_SCOPE'], },
      product_scope: { type: 'number', title: '产品范围', default: 1, enum: this.cacheService.getNone('ddl')['DELIVERY_FEE_EXEMPT.PRODUCT_SCOPE'], },
      status: { type: 'number', title: '状态', default: 1, enum: this.cacheService.getNone('ddl')['SYSTEM.STATUS'], },
      remark: { type: 'string', title: '备注' },
    },
    required: [
      'express_company_id',
      'dept_id',
      'start_quantity',
      'business_scope',
      'product_scope',
      'status',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $express_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择物流简称',
      asyncData: () => {
        return this._logisticsManagementService.getCourierList({ ps: 1000 }).pipe(
          map((res) => {
            return res.data.map(m => ({ label: m.short_name, value: m.id, disabled: !m.status }));
          })
        );
      }
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._recognitionService.goodsDeptOptions(),
    },
    $start_quantity: {
      placeholder: '请输入发起量(件)',
    },
    $business_scope: {
      widget: 'radio',
      placeholder: '请选择商业范围',
    },
    $product_scope: {
      widget: 'radio',
      placeholder: '请选择产品范围',
    },
    $status: {
      widget: 'radio',
      placeholder: '请选择状态',
    },
    $remark: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    public _logisticsManagementService: LogisticsManagementService,
    private _recognitionService: RecognitionService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._logisticsManagementService.viewFeeExemption(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: DeliveryFeeExemptForm) {
    if (this.record.id > 0) {
      this._logisticsManagementService.editFeeExemption(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._logisticsManagementService.addFeeExemption(value).subscribe(res => {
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
