import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { VisitService } from '../../../../service/visit.service';
import { VisitForm } from '../../../../interface/from.interface';
import { customerConfig } from '../../../../selects/customer.select';

@Component({
  selector: 'app-marketing-visit-edit',
  templateUrl: './edit.component.html',
})
export class MarketingVisitEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  date: any = null;
  schema: SFSchema = {
    properties: {
      customer_id: { type: 'string', title: '客户' },
      visit_form: { type: 'string', title: '形式', enum: this.cacheService.getNone('ddl')['VISIT.VISIT_FORM'] },
      visit_date: { type: 'string', title: '时间' },
      return_task: { type: 'string', title: '回访任务' },
      return_date: { type: 'string', title: '回访日期' },
      is_returned: { type: 'boolean', title: '回访' },
      content: { type: 'string', title: '内容' },
    },
    required: ['customer_id', 'visit_form', 'visit_date', 'return_task', 'return_date'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: customerConfig({params: {favor: 1}, attr: 'customer'})
    },
    $visit_form: {
      placeholder: '请选择',
    },
    $visit_date: {
      widget: 'date',
      placeholder: '请选择',
    },
    $return_task: {
      placeholder: '请填写回访任务',
    },
    $return_date: {
      widget: 'date',
      placeholder: '请选择回访日期',
    },
    $is_returned: {
      checkedChildren: '已回访',
      unCheckedChildren: '待回访',
    },
    $content: {
      widget: 'textarea',
      placeholder: '请填写内容描述',
      autosize: { minRows: 6, maxRows: 10 }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public _visitService: VisitService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._visitService.view(this.record.id).subscribe(res => (this.i = res.data));
    }
  }

  /**
   * 提交
   * @param {VisitForm} value
   */
  save(value: VisitForm) {
    if (this.record.id > 0) {
      this._visitService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._visitService.add(value).subscribe(res => {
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
