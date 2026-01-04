import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { HKHXService } from '../../../../service/hkhx.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-recognition-hkhx-edit',
  templateUrl: './edit.component.html',
})
export class RecognitionHkhxEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      hx_type: { type: 'string', title: '核销类型', enum: this.cacheService.getNone('ddl')['HKHX.SOURCE.TYPE'] },
      hx_id: { type: 'string', title: '唯一编号' },
      amount: { type: 'number', title: '核销金额' },
      qc_sign: { type: 'string', title: '充值期初', enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }], default: 0 },
      dept_id: { type: 'string', title: '部门' },
      skxtype: { type: 'string', title: '款项类型', enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'], readOnly: true },
      memo: { type: 'string', title: '备注' },
    },
    required: ['sys_company_id', 'hx_type', 'hx_id', 'amount', 'qc_sign'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
    },
    $hx_type: {
      widget: 'select',
      placeholder: '请选择核销类型',
      change: value => {
        if (value == 5 || value == 6 || value == 7) {
          this.sf.schema.properties.skxtype.readOnly = false;
        }
        this.setRequiredHxType(value);
      },
    },
    $hx_id: {
      placeholder: '请填写唯一编号'
    },
    $amount: {
      placeholder: '请填写核销金额'
    },
    $qc_sign: {
      widget: 'radio',
      placeholder: '请填写是否充值期初',
      change: value => {
        this.setRequiredQcSign(value);
      },
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      visibleIf: {
        qc_sign: (value: any) => {
          return value === 1;
        }
      },
      asyncData: () => this._hKHXService.goodsDeptOptions(),
    },
    $skxtype: {
      widget: 'select',
      placeholder: '请选择款项类型',
      allowClear: true,
      visibleIf: {
        qc_sign: (value: any) => {
          return value === 1;
        }
      },
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _hKHXService: HKHXService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
  }

  /** 设置必填 */
  setRequiredHxType(value): void {
    let hx_type = value
    let qc_sign = this.sf.value.qc_sign
    this.setRequired(hx_type, qc_sign)
  }
  setRequiredQcSign(value): void {
    let hx_type = this.sf.value.hx_type
    let qc_sign = value
    this.setRequired(hx_type, qc_sign)
  }
  setRequired(hx_type, qc_sign) {
    if (qc_sign == 1 && (hx_type == 5 || hx_type == 6 || hx_type == 7)) {
      this.schema.required = ['sys_company_id', 'hx_type', 'hx_id', 'amount', 'qc_sign', 'skxtype'];
    } else if (qc_sign == 1 && (hx_type == 1 || hx_type == 2 || hx_type == 3 || hx_type == 4)) {
      this.schema.required = ['sys_company_id', 'hx_type', 'hx_id', 'amount', 'qc_sign', 'dept_id'];
    } else {
      this.schema.required = ['sys_company_id', 'hx_type', 'hx_id', 'amount', 'qc_sign'];
    }
    setTimeout(() => {
      const v = this.sf.value;
      this.sf.formData = v;
      this.sf.refreshSchema();
    });
  }
  save(value: any) {
    value.memo = value.memo ? value.memo : '手动新增货款核销强制核销'
    this._hKHXService.add(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
