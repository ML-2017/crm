import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { ObtainService } from '../../../../service/obtain.service';

@Component({
  selector: 'app-obtain-quota-book-center-set',
  templateUrl: './center-set.component.html',
})
export class ObtainQuotaBookCenterSetComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: this.cacheService.getNone('companies') },
      amount: { type: 'number', title: '额度金额(元)' },
    },
    required: [
      'sys_company_id',
      'amount',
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
      placeholder: '请选择所属公司',
      change: (valeu) => {
        this.obtainService.getQuotaCentre(valeu).subscribe(res => (this.sf.setValue('/amount', res.data.amount)));
      }
    },
    $amount: {
      placeholder: '请填写额度金额'
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public obtainService: ObtainService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.obtainService.getQuotaCentre(1).subscribe(res => (this.i = res.data));
  }

  save(value: any) {
    this.obtainService.addQuotaCentre(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });

  }

  close() {
    this.modal.destroy();
  }
}
