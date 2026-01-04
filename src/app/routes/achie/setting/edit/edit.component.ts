import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent, SFSchemaEnum } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { AchieService } from '../../../../service/achie.service';
import { filterAttr } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { GoodsDgForm } from '../../../../interface/from.interface';
import { goodsDataConfig, companyConfig } from '../../../../selects/index.select';
import { NzMessageService } from 'ng-zorro-antd';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { year } from '../../../../utils/utils-function';
@Component({
  selector: 'aapp-achie-setting-edit',
  templateUrl: './edit.component.html',
})
export class AchieSettingEditComponent extends BaseForm implements OnInit {
  confirmModal?: NzModalRef; // For testing by now
  record: any = {};
  i: any;
  /** 年份列表 */
  yearOptions: SFSchemaEnum[] = year(0).map(m => ({ label: `${m}年`, value: m })).reverse();
  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '所属年份', enum: this.yearOptions, default: new Date().getFullYear(), },
      goods_id: { type: 'string', title: '货品' },
      floor_price: { type: 'number', title: '底限价', minimum: 0 },
      score: { type: 'number', title: '分值标准', minimum: 0 },
      calibration_standard: { type: 'number', title: '校准标准（元/盒）', minimum: 0 },
      score_standard: { type: 'number', title: '分值校准（分/件）', minimum: 0 },
      assessment_unit_price: { type: 'number', title: '部门业绩考核单价', minimum: 0, },
      is_assessment: {
        type: 'string',
        title: '是否使用考核单价(部门)',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 0
      },
      centre_assessment_unit_price: { type: 'number', title: '中心考核单价', minimum: 0 },
      is_centre_assessment: {
        type: 'string',
        title: '是否使用考核单价(中心)',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 0
      },
      dept_id: { type: 'string', title: '产品销售部门', enum: this.cacheService.getNone('dept'), },
      company_ids: { type: 'string', title: '商业公司' },
      period: { type: 'string', title: '计算周期' },
      is_count_performance: {
        type: 'string',
        title: '是否计入业绩',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 0
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: 0
      },
      remarks: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['year', 'goods_id', 'floor_price', 'score', 'calibration_standard', 'score_standard', 'dept_id', 'period'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $duty: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择所属年份',
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataConfig({ params: { disabled: 0 }, attr: 'goods' }),
    },
    $floor_price: {
      placeholder: '请输入底限价',
    },
    $score: {
      placeholder: '请输入分值标准',
    },
    $calibration_standard: {
      placeholder: '请输入校准标准（元/盒）',
    },
    $score_standard: {
      placeholder: '请输入分值校准（分/件）',
    },
    $assessment_unit_price: {
      precision: 4,
      placeholder: '请输入部门业绩考核单价',
    },
    $is_assessment: {
      widget: 'select',
      placeholder: '请选择是否使用考核单价(部门)',
    },
    $centre_assessment_unit_price: {
      precision: 4,
      placeholder: '请输入中心考核单价',
    },
    $is_centre_assessment: {
      widget: 'select',
      placeholder: '请选择是否使用考核单价(中心)',
    },
    $dept_id: {
      widget: 'tree-select',
      placeholder: '选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
      showSearch: true,
      allowClear: true,
    },
    $company_ids: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: companyConfig({ params: { disabled: 1 }, attr: 'company' })
    },
    $period: {
      widget: 'date',
      mode: 'range',
      placeholder: '日期',
    },
    $is_count_performance: {
      widget: 'select',
      placeholder: '请选择是否计入业绩',
    },
    $status: {
      widget: 'select',
      placeholder: '请选择状态',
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
    private _goodsService: GoodsService,
    private _achieService: AchieService,
    private _message: NzMessageService,
    private notification: NzNotificationService,
    private _modal: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._achieService.achieSettingView(this.record.id).subscribe(res => {
        if (res.code === 0) {
          let period = []
          res.data.year = Number(res.data.year)
          period.push(res.data.start_use_at)
          period.push(res.data.end_use_at)
          res.data.period = period
          let initData: any = {}
          initData.year = res.data.year
          initData.goods_id = res.data.goods_id
          initData.goods = res.data.goods
          initData.floor_price = res.data.floor_price
          initData.score = res.data.score
          initData.calibration_standard = res.data.calibration_standard
          initData.score_standard = res.data.score_standard
          initData.assessment_unit_price = res.data.assessment_unit_price
          initData.is_assessment = res.data.is_assessment
          initData.dept_id = res.data.dept_id
          initData.company_ids = Number(res.data.company_ids)
          initData.company = res.data.companys[0]
          initData.period = period
          initData.is_count_performance = res.data.is_count_performance
          initData.status = res.data.status
          initData.remarks = res.data.remarks
          this.i = initData;
        }
      });
    }
  }

  /**
   * 提交
   */
  save(value: any) {
    let params = value
    params.start_use_at = value.period[0]
    params.end_use_at = value.period[1]
    delete params.period
    delete params.goods
    delete params.company
    if (this.record.id > 0) {
      this._achieService.editAchieSetting(this.record.id, params).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._achieService.addAchieSetting(params).subscribe((res) => {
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
