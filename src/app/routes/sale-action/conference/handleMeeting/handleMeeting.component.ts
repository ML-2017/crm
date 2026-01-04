import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { ConferenceService } from '../../../../service/conference.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-basis-handle-meeting',
  templateUrl: './handleMeeting.component.html',
})
export class BasisConferenceHandleMeetingComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;
  btnType: string;
  schema: SFSchema = {
    properties: {
      actual_meeting_address: { type: 'string', title: '会议地点' },
      actual_begin_time: {
        type: 'string',
        title: '开始时间',
        default: new Date(),
      },
    },
    required: ['actual_meeting_address', 'actual_begin_time'],
  };
  endSchema: SFSchema = {
    properties: {
      actual_end_time: {
        type: 'string',
        title: '结束时间',
        default: new Date(),
      },
    },
    required: ['actual_end_time'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $actual_meeting_address: {
      placeholder: '请填写会议地点',
    },
    $actual_begin_time: {
      widget: 'date',
      placeholder: '请选择会议开始时间',
      showTime: true,
      displayFormat: 'yyyy-MM-dd HH:mm:ss',
      format: 'YYYY-MM-DD HH:mm:ss',
    },
    $actual_end_time: {
      widget: 'date',
      placeholder: '请选择会议结束时间',
      showTime: true,
      displayFormat: 'yyyy-MM-dd HH:mm:ss',
      format: 'YYYY-MM-DD HH:mm:ss',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _conferenceService: ConferenceService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any) {
    let formData = value;
    delete formData.id;
    if (this.btnType == 'end') {
      this._conferenceService
        .endMeeting(this.record.id, formData)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this._conferenceService
        .startMeeting(this.record.id, formData)
        .subscribe(res => {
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
