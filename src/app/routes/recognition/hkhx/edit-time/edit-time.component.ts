import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { HKHXService } from '../../../../service/hkhx.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-recognition-hkhx-edit-time',
  templateUrl: './edit-time.component.html',
})
export class RecognitionHkhxEditTimeComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 主表ID */
  ids: number[];

  schema: SFSchema = {
    properties: {
      time: { type: 'string', title: '核销日期', default: new Date() },
    },
    required: ['time'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $time: {
      widget: 'date',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _hkhxService: HKHXService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any): void {
    this._hkhxService.editHxDate(this.ids, value.time).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
