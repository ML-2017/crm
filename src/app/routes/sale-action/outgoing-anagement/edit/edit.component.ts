import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { SaleActionService } from '../../../../service/sale-action.service';
import { BaseForm } from '../../../base-form';
import { NzModalService } from 'ng-zorro-antd/modal';
import { format, isBefore } from 'date-fns';
import { daysBetween } from '../../../../utils/utils-function';
@Component({
  selector: 'app-sale-action-outgoing-anagement-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
    ::ng-deep .ant-calendar-time .ant-calendar-footer .ant-calendar-today-btn { { display: none; }
  `],
})
export class SaleActionOutgoingAnagementEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      plan_name: { type: 'string', title: '外出计划名称', maxLength: 20 },
      out_place_from: { type: 'string', title: '起点', maxLength: 20 },
      out_place_to: { type: 'string', title: '目的地', maxLength: 20 },
      start_date: { type: 'string', title: '外出时段起', description: '注意: 该外出时段与考勤关联, 填写时请检查是否准确!' },
      end_date: { type: 'string', title: '外出时段止', description: '注意: 该外出时段与考勤关联, 填写时请检查是否准确!' },
      reason: { type: 'string', title: '事由', maxLength: 100 },
    },
    required: [
      'plan_name',
      'out_place_from',
      'out_place_to',
      'start_date',
      'end_date',
      'reason',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $plan_name: {
      placeholder: '请填写计划名称',
    },
    $out_place_from: {
      placeholder: '请填写起点',
    },
    $out_place_to: {
      placeholder: '请填写目的地',
    },
    $start_date: {
      widget: 'date',
      showTime: { nzFormat: 'HH:mm' },
      displayFormat: 'yyyy-MM-dd HH:mm',
      format: 'YYYY-MM-DD HH:mm',
      disabledDate: (current: Date): boolean => {
        return isBefore(current, format(new Date(), 'YYYY-MM-DD'))
      },
    },
    $end_date: {
      widget: 'date',
      showTime: { nzFormat: 'HH:mm' },
      showToday: false,
      displayFormat: 'yyyy-MM-dd HH:mm',
      format: 'YYYY-MM-DD HH:mm',
      disabledDate: (current: Date): boolean => {
        return isBefore(current, format(this.sf.getValue('/start_date'), 'YYYY-MM-DD'))
      },
    },
    $reason: {
      placeholder: '请填写事由',
      widget: 'textarea',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private modal: NzModalRef,
    public _saleActionService: SaleActionService,
    private _injector: Injector,
    private modalService: NzModalService,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._saleActionService.viewVisitPlan(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /**提示 */
  reminder(value: any, type) {
    value = this.filterAttribute(value);
    if (format(value.start_date, 'YYYY-MM-DD HH:mm') > format(value.end_date, 'YYYY-MM-DD HH:mm')) {
      this._message.info('外出时段起不能大于外出时段止!');
      return
    }
    if (daysBetween(value.start_date.split(' ')[0], value.end_date.split(' ')[0]) > 3) {
      this.modalService.confirm({
        nzTitle: '<i>系统提示</i>',
        nzContent: '<b>时长超过了3天，是否继续保存？</b>',
        nzOnOk: () => type === 'save' ? this.save(value) : this.submit_oa_plan(value)
      });
    } else {
      type === 'save' ? this.save(value) : this.submit_oa_plan(value)
    }
  }

  save(value: any) {
    value.is_submit_oa_plan = 0;
    if (this.record.id > 0) {
      this._saleActionService.editVisitPlan(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._saleActionService.addVisitPlan(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  submit_oa_plan(value: any) {
    if (this.record.id > 0) {
      this._saleActionService.auditVisitPlan(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      value.is_submit_oa_plan = 1;
      this._saleActionService.addVisitPlan(value).subscribe(res => {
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
