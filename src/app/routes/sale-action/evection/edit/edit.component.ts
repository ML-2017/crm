import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { EvectionService } from '../../../../service/evection.service';
import { BaseForm } from '../../../base-form';
import { NzModalService } from 'ng-zorro-antd/modal';
import { format, isBefore } from 'date-fns';
import { daysBetween } from '../../../../utils/utils-function';
@Component({
  selector: 'app-basis-evection-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class BasisEvectionEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      plan_name: { type: 'string', title: '计划名称', maxLength: 100 },
      evection_type: { type: 'string', title: '出差类型', enum: this.cacheService.getNone('ddl')['EVECTION_TYPE'], default: 0, readOnly: true },
      visit_means: { type: 'string', title: '交通方式', enum: this.cacheService.getNone('ddl')['EVECTION_VISIT_MEANS'] },
      is_self_drive_reimburse: { type: 'string', title: '是否按同程票价报销', enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }], default: 1 },
      is_contractor_settle_deduct: { type: 'string', title: '承包人结算扣除', enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }] },
      start_date: { type: 'string', title: '出差时段起', description: '注意: 该出差时段与考勤关联, 填写时请检查是否准确!' },
      end_date: { type: 'string', title: '出差时段止', description: '注意: 该出差时段与考勤关联, 填写时请检查是否准确!' },
    },
    required: [
      'plan_name',
      'visit_means',
      'is_self_drive_reimburse',
      'start_date',
      'end_date',
      'is_contractor_settle_deduct',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 150,
      grid: { span: 24 },
    },
    $plan_name: {
      placeholder: '请填写计划名称',
    },
    $evection_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择出差类型',
    },
    $visit_means: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择交通方式',
      change: (value) => {
        if (value != 3 && this.sf) {
          this.sf.setValue('/is_self_drive_reimburse', 1);
          this.sf.getProperty('/is_self_drive_reimburse').schema.readOnly = true;
        } else {
          this.sf.setValue('/is_self_drive_reimburse', 0);
          this.sf.getProperty('/is_self_drive_reimburse').schema.readOnly = false;
        }
      }
    },
    $is_self_drive_reimburse: {
      widget: 'radio',
    },
    $is_contractor_settle_deduct: {
      widget: 'radio',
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
  };

  constructor(
    private modal: NzModalRef,
    public evectionService: EvectionService,
    private _injector: Injector,
    private modalService: NzModalService,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.evectionService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          if (res.data.visit_means != 3) {
            this.schema.properties.is_self_drive_reimburse.readOnly = true;
          }
        }
      });
    }
  }

  /**提示 */
  reminder(value: any) {
    value = this.filterAttribute(value);
    if (format(value.start_date, 'YYYY-MM-DD HH:mm') > format(value.end_date, 'YYYY-MM-DD HH:mm')) {
      this._message.info('出差时段起不能大于出差时段止!');
      return
    }
    if (daysBetween(value.start_date.split(' ')[0], value.end_date.split(' ')[0]) > 10) {
      this.modalService.confirm({
        nzTitle: '<i>系统提示</i>',
        nzContent: '<b>时长超过了10天，是否继续保存？</b>',
        nzOnOk: () => this.save(value)
      });
    } else {
      this.save(value)
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this.evectionService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.evectionService.add(value).subscribe(res => {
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
