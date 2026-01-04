import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { AchieService } from '../../../../service/achie.service';
import { hospitalDevListConfig, hospitalDevGoodsListConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-achie-terminal-dev-edit-plan',
  templateUrl: './edit.component.html',
})
export class AchieTerminalDevEditPlanComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      dev_month: { type: 'string', title: '开发月份' },
      goods_id: { type: 'string', title: '产品信息' },
      hospital_list: { type: 'string', title: '医院信息' },
      plan_start_date: { type: 'string', title: '开发启动日期' },
      plan_end_date: { type: 'string', title: '开发结束日期' },
      remarks: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['dev_month', 'hospital_list', 'goods_id', 'plan_start_date', 'plan_end_date'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $dev_month: {
      widget: 'date',
      mode: 'month',
      placeholder: '请选择开发月份',
    },
    $hospital_list: {
      widget: 'select-modal',
      placeholder: '请选择医院',
      config: hospitalDevListConfig({ params: {} }, 'checkbox')
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择产品信息',
      config: hospitalDevGoodsListConfig({ params: {} })
    },
    $plan_start_date: {
      widget: 'date',
      placeholder: '请选择开发启动日期',
    },
    $plan_end_date: {
      widget: 'date',
      placeholder: '请选择开发结束日期',
    },
    $remarks: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _achieService: AchieService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$goods_id.config.params = {
      goods_class_id: this.record.goods_class.id
    };
    this.ui.$hospital_list.config.params = {
      type: this.record.type
    };
  }

  /**
   * 提交
   */
  save(value: any) {
    delete value.id
    value.type = this.record.type
    this._achieService.addHospitalDevBatch(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
