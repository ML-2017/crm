import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BehavioralIndicatorService } from '../../../../service/behavioral-indicator.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from 'app/routes/base-form';

@Component({
  selector: 'app-behavioral-indicator-release-behavio-target-resident-city',
  templateUrl: './resident-city.component.html',
})
export class BehavioralIndicatorReleaseBehavioTargetResidentCityComponent
  extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '人员',
      },
      resident_city_id: {
        type: 'string',
        title: '省市',
        enum: this.cacheService.getNone('city'),
      },
    },
    required: ['resident_city_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      widget: 'text',
    },
    $resident_city_id: {
      widget: 'cascader',
      showSearch: true,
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
    if (this.record.id > 0) {
      this.i = {
        id: this.record.id,
        name: this.record.name,
        resident_city_id:
          this.record.province && this.record.resident_city
            ? [this.record.province.id, this.record.resident_city.id]
            : null,
      };
    }
  }

  save(value: any) {
    let params = {
      resident_city_id: value.resident_city_id[1],
    };
    this.behavioralIndicatorService
      .editResidentCity(this.record.id, params)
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
