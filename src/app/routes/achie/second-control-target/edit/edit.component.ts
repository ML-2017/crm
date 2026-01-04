import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { SFSchema, SFUISchema, SFSchemaEnumType } from '@delon/form';
import { year } from '../../../../utils/utils-function';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-achie-second-control-target-edit',
  templateUrl: './edit.component.html',
})
export class AchieSecondControlTargetEditComponent
  extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  year: number;
  dept_id: number = this.cacheService.getNone('ddl')['DEPT_OTC_SK'][0].value;
  schema: SFSchema = {
    properties: {
      dept_id: {
        type: 'number',
        title: '部门',
        default: this.dept_id
      },
      year: {
        type: 'string',
        title: '年度',
        enum: year(
          new Date().getFullYear() - 4,
          new Date().getFullYear() + 4,
        ).map(m => ({
          label: `${m}年`,
          value: m.toString(),
        })),
        default: new Date().getFullYear(),
      },
      evection: {
        type: 'number',
        title: '出差天数',
        description: '（天/月）',
      },
      evection_visit: { type: 'number', title: '出差拜访数', description: '（个/天）' },
      delivery_company_visit: {
        type: 'number',
        title: '商业拜访',
        description: '（次/月）',
      },
      delivery_company_visit_promotion_meeting: {
        type: 'number',
        title: '促销活动启动会',
        description: '（场/月）',
      },
      delivery_company_visit_promotion_train: {
        type: 'number',
        title: '三员培训',
        description: '（场/月）',
      },
    },
    required: [
      'year',
      'evection',
      'evection_visit',
      'delivery_company_visit_promotion_meeting',
      'delivery_company_visit_promotion_train',
      'delivery_company_visit',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 168,
      grid: { span: 24 },
    },
    $dept_id: {
      hidden: true,
      widget: 'select',
      placeholder: '请选择所属部门',
    },
    $year: {
      widget: 'select',
      placeholder: '请选择年份',
    },
    $evection: {
      placeholder: '请输入出差天数',
    },
    $evection_visit: {
      placeholder: '请输入出差拜访数',
    },
    $delivery_company_visit: {
      placeholder: '请输入商业拜访数',
    },
    $delivery_company_visit_promotion_meeting: {
      placeholder: '请输入促销活动启动会场次',
    },
    $delivery_company_visit_promotion_train: {
      placeholder: '请输入三员培训场次',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public behavioralIndicatorService: BehavioralIndicatorService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.behavioralIndicatorService
      .getBehaviorTarget({ dept_id: this.dept_id, year: String(this.year) })
      .subscribe(res => {
        this.i = res.data;
        if (res.data === null) {
          this.i.year = this.year
        }
      });
  }

  save(value: any) {
    value = this.filterAttribute(value);
    this.behavioralIndicatorService
      .releaseBehaviorTarget(value)
      .subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
  }

  close() {
    this.modal.destroy();
  }
}
