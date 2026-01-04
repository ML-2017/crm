import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-apply-bgz-edit-cost-detail',
  templateUrl: './edit-cost-detail.component.html',
})
export class SettlementApplyBgzEditCostDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单ID */
  settementId: number;
  
  schema: SFSchema = {
    properties: {
      type_id: { type: 'string', title: '科目名称' },
      company_fee: { type: 'number', title: '方盛承担费用' },
      dept_fee: { type: 'number', title: '部门承担费用' },
      fee_memo: { type: 'string', title: '费用承担情况' },
      remark: { type: 'string', title: '备注' },
    },
    required: ['type_id', 'company_fee', 'dept_fee'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: {span: 24 },
    },
    $type_id: {
      widget: 'select', 
      placeholder: '请选择科目名称',
      allowClear: true,
      showSearch: true,
      dropdownStyle: {'height': '50vh', 'overflow-y': 'auto'},
      asyncData: () => this._settlementApplyBgzService.getCostTypeList({pi: 1, ps: 1000}).pipe(
        map(m => {
          return m.data.map(v => ({label: v.name, value: v.id}));
        }),
      ),
    },
    $company_fee: {
      placeholder: '请填写方盛承担费用',
    },
    $dept_fee: { 
      placeholder: '请填写部门承担费用' 
    },
    $fee_memo: {
      widget: 'textarea',
      placeholder: '请填写费用承担情况',
      autosize: { minRows: 4, maxRows: 6 },
    },
    $remark: {
      widget: 'md',
      placeholder: '请填写备注',
      options: {
        toolbar: ['fullscreen'],
      }
    }
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._settlementApplyBgzService.costDtlView(this.record.id).subscribe((res) => {
        if(res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    value = Object.assign(value, {apply_id: this.settementId});
    if (this.record.id > 0) {
      this._settlementApplyBgzService.costDtlEdit(this.record.id, value).subscribe(res => {
        if(res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._settlementApplyBgzService.costDtlAdd(value).subscribe(res => {
        if(res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close() {
    this.nzmodal.destroy();
  }
}
