import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { year } from '../../../../utils/utils-function';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-behavioral-indicator-release-behavio-target-edit',
  templateUrl: './edit.component.html',
})
export class BehavioralIndicatorReleaseBehavioTargetEditComponent
  extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  year: number;
  dept_id: number = this.cacheService.getNone('ddl')['DEPT_OTC'][0].value;
  schema: SFSchema = {
    properties: {
      dept_id: {
        type: 'number',
        title: '部门',
        default: this.dept_id,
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
      agency_commerce: {
        type: 'number',
        title: '代理商会',
        description: '(次/月/省)',
      },
      evection: { type: 'number', title: '出差', description: '(天/月)' },
      customer_visit: {
        type: 'number',
        title: '客户拜访',
        description: '(次/月/省)',
      },
      chain_headquarters_visit: {
        type: 'string',
        title: '连锁总部拜访(常驻城市)',
        description: '(次/家/月)',
      },
      chain_headquarters_visit_nr: {
        type: 'number',
        title: '连锁总部拜访(非常驻城市)',
        description: '(次/家/月)',
      },
      chain_stores_visit: {
        type: 'number',
        title: '连锁门店拜访(常驻城市)',
        description: '(次/月)',
      },
      chain_stores_visit_nr: {
        type: 'number',
        title: '连锁门店拜访(非常驻城市)',
        description: '(次/月)',
      },
      delivery_company_visit: {
        type: 'number',
        title: '商业拜访(常驻城市)',
        description: '(次/月)',
      },
      delivery_company_visit_nr: {
        type: 'number',
        title: '商业拜访(非常驻城市)',
        description: '(次/月)',
      },
    },
    required: [
      'year',
      'agency_commerce',
      'evection',
      'customer_visit',
      'chain_headquarters_visit',
      'chain_headquarters_visit_nr',
      'chain_stores_visit',
      'chain_stores_visit_nr',
      'delivery_company_visit',
      'delivery_company_visit_nr',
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
    $agency_commerce: {
      placeholder: '请输入代理商会',
    },
    $evection: {
      placeholder: '请输入出差',
    },
    $customer_visit: {
      placeholder: '请输入客户拜访',
    },
    $chain_headquarters_visit: {
      placeholder: '请输入连锁总部拜访(常驻城市)',
    },
    $chain_headquarters_visit_nr: {
      placeholder: '请输入连锁总部拜访(非常驻城市)',
    },
    $chain_stores_visit: {
      placeholder: '请输入连锁门店拜访(常驻城市)',
    },
    $chain_stores_visit_nr: {
      placeholder: '请输入连锁门店拜访(非常驻城市)',
    },
    $delivery_company_visit: {
      placeholder: '请输入商业拜访(非常驻城市)',
    },
    $delivery_company_visit_nr: {
      placeholder: '请输入商业拜访(非常驻城市)',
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
