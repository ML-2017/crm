import { Component, OnInit, Injector } from '@angular/core';
import { STChange, STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { CourierService } from '../../../../service/courier.service';
import { SingleEditComponent } from '@shared/components/single-edit/single-edit.component';
import { ReportService } from 'app/service/report.service';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { ReportAccrualDtlModalComponent } from '../dtl-modal/dtl-modal.component';
import { isNull } from 'util';

@Component({
  selector: 'app-report-accrual-dtl',
  templateUrl: './dtl.component.html',
})
export class ReportAccrualDtlComponent extends TableBasis implements OnInit {
  record: any = {};

  url: string = null;

  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '省份', index: 'cdepname', width: '60px', fixed: 'left' },
    {
      title: '未结算金额',
      index: 'unsettled',
      key: 'unsettled',
      render: 'unsettled',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '入职应发工资金额',
      index: 'salary_payment',
      key: 'salary_payment',
      render: 'salary_payment',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '待计提推广费',
      index: 'promotion_fhd',
      key: 'promotion_fhd',
      render: 'promotion_fhd',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '已审未付款金额',
      index: 'audited_unpaid',
      key: 'audited_unpaid',
      render: 'audited_unpaid',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '已计提未冲销金额',
      index: 'planned_notcx',
      key: 'planned_notcx',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '已计提未付款金额',
      index: 'planned_unpaid',
      key: 'planned_unpaid',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '差异1',
      index: 'diff_1',
      key: 'diff_1',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '月度应计提',
      index: 'month_plan_withdraw',
      key: 'month_plan_withdraw',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '月度最后计提',
      index: 'month_actual_withdraw',
      key: 'month_actual_withdraw',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '差异2',
      index: 'diff_2',
      key: 'diff_2',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '少计提',
      index: 'small_plan_withdraw',
      key: 'small_plan_withdraw',
      statistical: { type: 'sum', currency: false },
      render: 'small_plan_withdraw',
    },
    {
      title: '最终计提',
      index: 'plan_withdraw_amount',
      key: 'plan_withdraw_amount',
      statistical: { type: 'sum', currency: false },
    },
  ];

  /** table字段 对应的 文件key */
  fileskey: object = {
    //未结算金额 - 发货单回款表；JS明细表；JS明细表；票折金额表
    unsettled: [
      'unsettled_fhd_file',
      'unsettled_settle_file',
      'unsettled_remain_file',
      'unsettled_ticket_file',
    ],
    //应发工资 - 付款明细表
    salary_payment: ['salary_payment_file', 'salary_settlement_file'],
    //当月待计提推广费 - 发货单表
    promotion_fhd: ['promotion_fhd_file'],
    //已审核但未付款 - 付款明细表；已审核但未付款 - 付款明细表
    audited_unpaid: [
      'audited_unpaid_payment_file',
      'audited_unpaid_merge_file',
      'audited_unpaid_settlement_file',
    ],
  };

  constructor(
    private _injector: Injector,
    private _reportService: ReportService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `推广计提费(${this.record.id})`;
    }
    this.url = `/report/plan-withdraw-dtl/list?plan_withdraw_id=${this.record.id}`;
  }

  /**
   * @description: 是否显示弹窗 相应的file有值才显示
   * @param {String} key 字段名
   * @param {Row} row 行数据
   */
  getModalVisible(key: string, row: any): boolean {
    const fileKey = this.fileskey[key];
    return fileKey.some(k => !isNull(row[k]));
  }

  /** 重写搜索 */
  inputSearch(item: { value: string }): void {
    this.params = Object.assign(this.params, { plan_at: item.value });
    this.reload();
  }

  /**
   * 编辑少计提
   * @param {string|number} 当前编辑的数据
   * @param {any} item 表格行数据
   * @param {SingleEditComponent} instance 组件实例
   */
  editFieldChange(
    value: number,
    item: any,
    instance: SingleEditComponent,
  ): void {
    this._reportService
      .editAccrual(item.id, { small_plan_withdraw: value })
      .subscribe(res => {
        if (res.code === 0) {
          this.reload();
        } else {
          instance.recoverValue();
        }
      });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(
        ImportFileComponent,
        {
          title: '已计提未冲销金额',
          tempUrl: '/report/plan-withdraw-dtl/export-planned-notcx-temp',
          fileName: '已计提未冲销导入模板',
          url: `/report/plan-withdraw-dtl/import-planned-notcx`,
          name: 'planned_notcx_file',
          uploadParams: { plan_withdraw_id: this.record.id },
        },
        { size: 'sm' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * @description: 格点击
   * @param {any} item
   * @param {string} keyValue
   */
  tdClickHandle(item: any, keyValue: string): void {
    const keys = this.fileskey[keyValue] || [];
    let title = '';
    switch (keyValue) {
      case 'unsettled':
        title = '未结算金额';
        break;
      case 'salary_payment':
        title = '入职应发工资';
        break;
      case 'promotion_fhd':
        title = '需计提的全部推广费';
        break;
      case 'audited_unpaid':
        title = '已审核但未付款金额';
        break;
      default:
        break;
    }
    this.modal
      .create(
        ReportAccrualDtlModalComponent,
        { title, record: item, keys },
        { size: 'lg' },
      )
      .subscribe(() => {});
  }
}
