import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { AchieService } from '../../../../service/achie.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { hospitalQuantityForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { year } from '../../../../utils/utils-function';
import {
  hospitalUserSelectConfig,
  terminalConfig,
  goodsDataConfig,
} from '../../../../selects/index.select';
import { format } from 'date-fns';
@Component({
  selector: 'app-achie-hospital-quantity-edit',
  templateUrl: './edit.component.html',
  styles: [
    `
      .months {
        margin-top: 20px;
      }
      .months th {
        text-align: center;
      }
      .months td {
        text-align: center;
        padding: 0px !important;
      }
      ::ng-deep .months .ant-input-number-handler-wrap {
        display: none !important;
      }
      ::ng-deep .months .ant-input-number {
        border: none;
        background-color: transparent;
      }
      ::ng-deep .months .ant-input-number .ant-input-number-input {
        text-align: center;
      }
      .flex {
        display: flex;
        align-items: center;
      }
    `,
  ],
})
export class AchieHospitalQuantityEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 月数据下标 */
  idx: number = 0
  /** 年份列表 */
  yearOptions: SFSchemaEnum[] = year(0)
    .map(m => ({ label: `${m}年`, value: m }))
    .reverse();
  /** 责任人 */
  user: any;
  /** 终端医院 */
  terminal: any;
  /** 货品 */
  goods: any;
  /** 责任人配置 */
  hospitalUserSelectConfig: selectModal = hospitalUserSelectConfig({});

  /** 终端医院配置 */
  terminalConfig: selectModal = terminalConfig({ params: { disabled: 0 } });

  /** 货品配置 */
  goodsDataConfig: selectModal = goodsDataConfig({});

  /** 季度 */
  quarterType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['QUARTER'];

  /** 初始流向月份 */
  initFlowMonthType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'MONTH'
  ];
  /** 流向月份 */
  flowMonthType: SFSchemaEnumType[] = [];
  /** 月份字段 */
  monthFields: string[] = [
    'month_1_num',
    'month_2_num',
    'month_3_num',
    'month_4_num',
    'month_5_num',
    'month_6_num',
    'month_7_num',
    'month_8_num',
    'month_9_num',
    'month_10_num',
    'month_11_num',
    'month_12_num',
  ];

  /** 月份数据 */
  month_data: any[] = this.initMonthData;

  constructor(
    private modal: NzModalRef,
    public achieService: AchieService,
    private fb: FormBuilder,
    private _injector: Injector,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      data_year: [new Date().getFullYear(), [Validators.required]], // 所属年份
      principal_id: [null, [Validators.required]], // 责任人
      terminal_id: [null, [Validators.required]], // 终端
      goods_id: [null, [Validators.required]], // 产品和规格
      last_year_form_month_sale: [null, [Validators.required]], // 上一年形成月销量
      first_dev_month: [null], // 首次开发月份
      lock_quarter: [null, [Validators.required]], // 锁定季度
      flow_month_start: [null, [Validators.required]], // 流向开始月份
      flow_month_end: [null, [Validators.required]], // 流向结束月份
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.achieService.hospitalQuantityView(this.record.id).subscribe(res => {
        const data = res.data;
        this.i = data;
        if (res.code === 0) {
          this.setFormDisabledItems(this.validateForm, ['data_year']);
          this.idx = data.month_data.findIndex(item => item.this_year === data.data_year - 1);
          this.goods = data.goods;
          this.terminal = data.terminal;
          this.user = {
            id: data.principal_id,
            name: data.principal,
          };
          this.month_data = data.month_data;
          this.lockQuarterChange(data.lock_quarter);
          this.validateForm.patchValue(data);
        }
      });
    }
  }

  /**
   * 初始月份数据
   * @return {any[]}
   */
  get initMonthData(): any[] {
    return [
      {
        this_year: new Date().getFullYear() - 1,
        month_1_num: 0,
        month_2_num: 0,
        month_3_num: 0,
        month_4_num: 0,
        month_5_num: 0,
        month_6_num: 0,
        month_7_num: 0,
        month_8_num: 0,
        month_9_num: 0,
        month_10_num: 0,
        month_11_num: 0,
        month_12_num: 0,
      },
    ];
  }

  /**
   * 年份值变更
   * @param {number} year 年份值变更
   */
  yearChange(year: number): void {
    this.month_data[0].this_year = year - 1;
  }

  /**
   * 月份控件输入值格式化
   * @param {number} value
   */
  monthFormatter(value: number | ''): number {
    return value !== '' ? parseInt(String(value)) : 0;
  }

  /**
   * 数值改变时回调
   */
  monthModelChange(value, field, idx): void {
    this.month_data[idx][field] = this.monthFormatter(value);
  }

  /** 季度变更回调 */
  lockQuarterChange(num): void {
    switch (num) {
      case 1:
        this.flowMonthType = this.initFlowMonthType.slice(0, 1);
        this.validateForm.patchValue({
          flow_month_start: 1,
          flow_month_end: 3,
        });
        break;
      case 2:
        this.flowMonthType = this.initFlowMonthType.slice(0, 4);
        this.validateForm.patchValue({
          flow_month_start: 4,
          flow_month_end: 6,
        });
        break;
      case 3:
        this.flowMonthType = this.initFlowMonthType.slice(0, 7);
        this.validateForm.patchValue({
          flow_month_start: 7,
          flow_month_end: 9,
        });
        break;
      case 4:
        this.flowMonthType = this.initFlowMonthType.slice(0, 10);
        this.validateForm.patchValue({
          flow_month_start: 10,
          flow_month_end: 12,
        });
        break;
      default:
        break;
    }
  }

  /** 获取流向首次开发月份 */
  getFirstFlowTime(): void {
    let item = this.validateForm.value;
    if (item.terminal_id && item.goods_id) {
      let params = {
        terminal_id: item.terminal_id,
        goods_id: item.goods_id,
      };
      this.achieService.getFirstFlowTime(params).subscribe(res => {
        if (res.code === 0) {
          if (res.data.month) {
            this.validateForm.patchValue({
              first_dev_month: res.data.month,
            });
          }
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {hospitalQuantityForm} value
   */
  submitForm(value: hospitalQuantityForm): void {
    value.first_dev_month = format(value.first_dev_month, 'YYYY-MM');
    value.month_data = this.month_data[0];
    if (this.record.id > 0) {
      this.achieService
        .hospitalQuantityEdit(this.record.id, value)
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
    } else {
      this.achieService.hospitalQuantityAdd(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.month_data = this.initMonthData;
    this.validateForm.reset();
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
