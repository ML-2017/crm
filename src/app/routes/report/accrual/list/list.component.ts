import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { ReportAccrualExportComponent } from '../export/export.component';
import { CacheService } from '@delon/cache';
import { isNull } from 'util';
import { ReportAccrualDtlModalComponent } from '../dtl-modal/dtl-modal.component';

@Component({
  selector: 'app-report-accrual-list',
  templateUrl: './list.component.html',
})
export class ReportAccrualListComponent extends TableBasis implements OnInit {
  url: string = '/report/plan-withdraw/list';
  exportUrl: string = '/report/plan-withdraw/export';
  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      type: 'checkbox',
      width: '40px',
      fixed: 'left',
    },
    { title: 'ID', index: 'id', render: 'id', width: '60px', fixed: 'left' },
    {
      title: '计提月度',
      index: 'plan_at',
      type: 'date',
      dateFormat: 'YYYY-MM',
      width: '86px',
      fixed: 'left',
    },
    { title: '未结算金额', index: 'unsettled', render: 'unsettled' },
    { title: '入职应发工资金额', index: 'salary', render: 'salary' },
    { title: '待计提推广费', index: 'promotion', render: 'promotion' },
    {
      title: '已审未付款金额',
      index: 'audited_unpaid',
      render: 'audited_unpaid',
    },
    { title: '已计提未冲销金额', index: 'planned_notcx' },
    { title: '已计提未付款金额', index: 'planned_unpaid' },
    { title: '差异1', index: 'planned_unpaid' },
    { title: '月度应计提', index: 'month_plan_withdraw' },
    { title: '月度最后计提', index: 'month_actual_withdraw' },
    { title: '差异2', index: 'diff_2' },
    { title: '少计提', index: 'small_plan_withdraw' },
    { title: '最终计提', index: 'plan_withdraw_amount' },
    {
      title: '状态',
      index: 'status',
      type: 'tag',
      width: '66px',
      tag: {
        0: { text: '生成中', color: 'orange' },
        1: { text: '已生成', color: 'green' },
      },
      fixed: 'right',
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
    //入职应发工资 - 付款明细表
    salary: ['salary_payment_file', 'salary_settlement_file'],
    //需计提的全部推广费 - 发货单表
    promotion: ['promotion_fhd_file'],
    //已审核但未付款 - 付款明细表；已审核但未付款 - 付款明细表
    audited_unpaid: [
      'audited_unpaid_payment_file',
      'audited_unpaid_merge_file',
      'audited_unpaid_settlement_file',
    ],
  };

  constructor(
    private _injector: Injector,
    private _cacheService: CacheService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  /**
   * @description: 是否显示弹窗 相应的file有值才显示
   * @param {String} key 字段名
   * @param {Row} row 行数据
   */
  getModalVisible(key: string, row: any): boolean {
    const fileKey = this.fileskey[key];
    return fileKey.some(k => !isNull(row[k]));
  }

  /**
   * 查看
   * @param {any} item
   */
  view(record: any): void {
    this.router.navigate(['/report/accrual', record.id]);
  }

  /**
   * 打开生成弹框
   */
  showExport(): void {
    const record = this._cacheService.getNone('accrual_edit_val');
    this.modal
      .createStatic(ReportAccrualExportComponent, { record }, { size: 'md' })
      .subscribe(() => {
        this.reload();
      });
  }

  /** 重写搜索 */
  inputSearch(item: { value: string }): void {
    this.params = Object.assign(this.params, { plan_at: item.value });
    this.reload();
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
      case 'salary':
        title = '入职应发工资';
        break;
      case 'promotion':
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
        { size: 1000 },
      )
      .subscribe(() => this.reload());
  }
}
