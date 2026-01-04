import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { format } from 'date-fns';
import { twoRateService } from '../../../../service/two-rate.service';
import { year } from '../../../../utils/utils-function';
import { twoRateForm } from '../../../../interface/from.interface';
import { terminalConfig, goodsDataConfig, promoterConfig } from '../../../../selects/index.select';

@Component({
  selector: 'sale-action-two-rate-edit',
  templateUrl: './edit.component.html',
})
export class SaleActionTwoRateEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '年度', enum: year().map(m => ({ label: `${m}年`, value: m })), default: new Date().getFullYear() },
      due_date: { type: 'string', title: '进院月份', default: format(new Date(), 'YYYY-MM') },
      terminal_id: { type: 'string', title: '终端' },
      goods_id: { type: 'string', title: '产品名称' },
      source: { type: 'string', title: '销售统计来源', enum: this.cacheService.getNone('ddl')['TWO_RATE_STATISTICS_SOURCE'] },
      promoter_id: { type: 'string', title: '推广人' },
      max_number: { type: 'string', title: '最高限(盒)' },
      delivery_company_name: { type: 'string', title: '配送商业' },
      terminal_type: { type: 'string', title: '医院分类', enum: this.cacheService.getNone('ddl')['TERMINAL.HOSPITAL_TYPE'] },
      target_number: { type: 'string', title: '目标销量(月均/盒)' },
      is_bg: { type: 'number', title: '是否标杆医院', enum: this.cacheService.getNone('ddl')['SETTLEMENT.LXJZ'] },
      cf_db_rate: { type: 'string', title: '处方达标(是/否)' },
      bq_fg_rate: { type: 'string', title: '病区覆盖(是/否)' },
      jz_fg_rate: { type: 'string', title: '急诊覆盖(是/否)' },
      mark: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['year', 'due_date', 'terminal_id', 'goods_id', 'source'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $year: {
      widget: 'select',
      placeholder: '请选择年份',
    },
    $due_date: {
      widget: 'date',
      mode: 'month',
      placeholder: '请选择进院月份',
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig({
        attr: 'terminal', params: {}
      }),
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择产品',
      config: goodsDataConfig({ attr: 'goods', params: {} })
    },
    $source: {
      widget: 'radio',
      placeholder: '请选择销售统计来源',
    },
    $promoter_id: {
      widget: 'select-modal',
      placeholder: '请选择推广人',
      config: promoterConfig({ params: {}, attr: 'promoter' }),
    },
    $max_number: {
      placeholder: '请输入最高限(盒)',
    },
    $delivery_company_name: {
      placeholder: '请输入配送商业',
    },
    $terminal_type: {
      widget: 'select',
      placeholder: '请选择医院分类',
    },
    $target_number: {
      placeholder: '请输入目标销量(盒)',
    },
    $is_bg: {
      widget: 'select',
      placeholder: '请选择是否标杆',
    },
    $cf_db_rate: {
      placeholder: '请输入处方达标(是/否)',
    },
    $bq_fg_rate: {
      placeholder: '请输入病区覆盖(是/否)',
    },
    $jz_fg_rate: {
      placeholder: '请输入急诊覆盖(是/否)',
    },
    $mark: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _twoRateService: twoRateService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._twoRateService.viewTwoRate(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          res.data.year = Number(res.data.year);
          res.data.promoter = {
            name: res.data.promoter,
            id: res.data.promoter_id,
          }
          this.i = res.data;
        }
      });
    }
  }

  /**
   * 提交
   */
  save(value: twoRateForm) {
    delete value.id
    value.due_date = this.formatDate(value.due_date, 'YYYY-MM');
    if (this.record.id > 0) {
      this._twoRateService.editTwoRate(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._twoRateService.addTwoRate(value).subscribe((res) => {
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
