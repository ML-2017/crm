import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { EvectionService } from '../../../../service/evection.service';
import { BaseForm } from '../../../base-form';
import { evectionOaSummariseAuditForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-oa-summarise-form',
  templateUrl: './edit.component.html',
})
export class BasisOaSummariseEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      oa_plan_no: { type: 'string', title: '出差申请OA号' },
      actual_start_date: { type: 'string', title: '实际出差时段' },
      actual_end_date: { type: 'string', title: '实际出差时段' },
      actual_visit_means: { type: 'string', title: '实际交通方式', enum: this.cacheService.getNone('ddl')['EVECTION_VISIT_MEANS'] },
    },
    required: [
      'actual_start_date',
      'actual_end_date',
      'actual_visit_means'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $oa_plan_no: {
      widget: 'text',
      placeholder: '请填写出差申请OA号',
    },
    $actual_start_date: {
      widget: 'date',
      end: 'actual_end_date',
      showTime: true,
      displayFormat: 'yyyy-MM-dd HH:mm:ss',
      format: 'YYYY-MM-DD HH:mm:ss'
    },
    $actual_end_date: {
      widget: 'date',
      end: 'actual_end_date',
      showTime: true,
      displayFormat: 'yyyy-MM-dd HH:mm:ss',
      format: 'YYYY-MM-DD HH:mm:ss'
    },
    $actual_visit_means: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择医院性质',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public evectionService: EvectionService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.i = this.record;
      this.i.actual_start_date = this.record.start_date;
      this.i.actual_end_date = this.record.end_date;
      this.i.actual_visit_means = this.record.visit_means;
    }
  }

  save(value: evectionOaSummariseAuditForm): void {
    if (this.record.id > 0) {
      this.evectionService.oaSummarisAudit(this.record.id, value).subscribe((res) => {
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
