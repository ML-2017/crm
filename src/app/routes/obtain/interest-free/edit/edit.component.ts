import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { format } from 'date-fns';
import { ObtainService } from '../../../../service/obtain.service';
import { RecognitionService } from '../../../../service/recognition.service';
import { GoodsService } from '../../../../service/goods.service';
import { companyConfig } from '../../../../selects/index.select';
import { InterestFreeForm } from '../../../../interface/from.interface';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-obtain-interest-free-edit',
  templateUrl: './edit.component.html',
})
export class ObtainInterestFreeEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      if_month: { type: 'string', title: '月度', default: format(new Date(), 'YYYY-MM') },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies'))
      },
      dept_id: { type: 'string', title: '部门信息' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      amount: { type: 'number', title: '免息额度(元)' },
      remarks: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['if_month', 'sys_company_id', 'dept_id', 'delivery_company_id', 'amount'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $if_month: {
      widget: 'date',
      mode: 'month',
      placeholder: '请选择月度',
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      change: (value) => {
        if (value) {
          this.ui.$delivery_company_id.config.params.sys_company_id = value;
        }
      },
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._recognitionService.goodsDeptOptions(),
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({ params: {}, attr: 'delivery_company' }),
    },
    $amount: {
      precision: 2,
      placeholder: '请输入免息额度',
    },
    $remarks: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _obtainService: ObtainService,
    private _recognitionService: RecognitionService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._obtainService.viewInterestFree(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   */
  save(value: InterestFreeForm) {
    if (this.record.id > 0) {
      this._obtainService.editInterestFree(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._obtainService.addInterestFree(value).subscribe((res) => {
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
