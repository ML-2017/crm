import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { BaseForm } from '../../../base-form';
import { userConfig } from '../../../../selects/index.select';
import { year } from '../../../../utils/utils-function';
import { RecognitionService } from '../../../../service/recognition.service';
@Component({
  selector: 'app-achie-behavior-medical-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class AchieBehaviorMedicalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  dept_id: number = this.cacheService.getNone('ddl')['DEPT_YXSCB'][0].value;
  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '年度', enum: year().map(m => ({ label: `${m}年`, value: m })), default: new Date().getFullYear() },
      user_id: { type: 'string', title: '推广经理' },
      type: {
        type: 'string', title: '类别', enum: [
          { label: '科会', value: 1 },
          { label: '协访', value: 2 },
        ],
      },
      dept_id: {
        type: 'string',
        title: '分公司',
      },
      branching: {
        type: 'string',
        title: '产品线',
        enum: this.cacheService.getNone('ddl')['BRANCHING'],
      },
      province: { type: 'string', title: '省份' },
      month_1: { type: 'number', title: '1月指标' },
      month_2: { type: 'number', title: '2月指标' },
      month_3: { type: 'number', title: '3月指标' },
      month_4: { type: 'number', title: '4月指标' },
      month_5: { type: 'number', title: '5月指标' },
      month_6: { type: 'number', title: '6月指标' },
      month_7: { type: 'number', title: '7月指标' },
      month_8: { type: 'number', title: '8月指标' },
      month_9: { type: 'number', title: '9月指标' },
      month_10: { type: 'number', title: '10月指标' },
      month_11: { type: 'number', title: '11月指标' },
      month_12: { type: 'number', title: '12月指标' },
    },
    required: [
      'year',
      'user_id',
      'type',
      'dept_id',
      'branching',
      'month_1',
      'month_2',
      'month_3',
      'month_4',
      'month_5',
      'month_6',
      'month_7',
      'month_8',
      'month_9',
      'month_10',
      'month_11',
      'month_12',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $year: {
      widget: 'select',
      placeholder: '请选择年份',
    },
    $user_id: {
      widget: 'select-modal',
      placeholder: '请选择推广经理',
      config: userConfig({ attr: 'user', params: {} }),
    },
    $type: {
      widget: 'select',
      placeholder: '请选择类别',
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._recognitionService.goodsDeptOptions(),
    },
    $branching: {
      widget: 'select',
      mode: 'multiple',
      allowClear: true,
      placeholder: '请选择产品线',
    },
    $province: {
      placeholder: '请填写省份',
    },
    $month_1: {
      placeholder: '请填写1月指标',
    },
    $month_2: {
      placeholder: '请填写2月指标',
    },
    $month_3: {
      placeholder: '请填写3月指标',
    },
    $month_4: {
      placeholder: '请填写4月指标',
    },
    $month_5: {
      placeholder: '请填写5月指标',
    },
    $month_6: {
      placeholder: '请填写6月指标',
    },
    $month_7: {
      placeholder: '请填写7月指标',
    },
    $month_8: {
      placeholder: '请填写8月指标',
    },
    $month_9: {
      placeholder: '请填写9月指标',
    },
    $month_10: {
      placeholder: '请填写10月指标',
    },
    $month_11: {
      placeholder: '请填写11月指标',
    },
    $month_12: {
      placeholder: '请填写12月指标',
    },
  };

  constructor(
    private modal: NzModalRef,
    public _achieService: AchieService,
    private _recognitionService: RecognitionService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$user_id.config.params = {
      'dept_ids[]': this.dept_id
    };
    if (this.record.id > 0) {
      this._achieService.medicalTargetView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          if (res.data.dept) {
            res.data.dept_id = res.data.dept.id
            res.data.branching = res.data.branching ? res.data.branching.split(',').map(num => parseInt(num)) : res.data.branching
          }
          this.i = res.data;
          this.i.year = Number(res.data.year)
        }
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._achieService.editMedicalTarget(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._achieService.addMedicalTarget(value).subscribe(res => {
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
