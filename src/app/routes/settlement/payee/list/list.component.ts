import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { sumBy, uniqBy } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementPayeeEditComponent } from '../edit-pk/edit.component';
import { SettlementPayeeEditOAComponent } from '../edit-oa/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { deepGet } from '@delon/util';
import { SettlementPayeeEditMergeComponent } from '../edit-merge/edit-merge.component';
import { NzPopconfirmModule } from 'ng-zorro-antd';

@Component({
  selector: 'app-settlement-payee-list',
  templateUrl: './list.component.html',
  styleUrls: ['../payee.less'],
})
export class SettlementPayeeListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/payee/list';
  exportUrl: string = '/settlement/payee/export';
  /** 查询的付款汇总数据 */
  mergeData: any = null;
  /** 获取深层对象属性 */
  deepGet: Function = deepGet;

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          placeholder: '请选择所属公司',
          allowClear: true,
        },
      },
      status: {
        type: 'string',
        title: '是否已合并',
        enum: [
          { label: '全部', value: '' },
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: '',
        ui: {
          placeholder: '请选择是否已合并',
          widget: 'select',
          allowClear: true,
        },
      },
      is_paid: {
        type: 'string',
        title: '是否已付款',
        enum: [
          { label: '全部', value: '' },
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        default: '',
        ui: {
          placeholder: '请选择是否已付款',
          widget: 'select',
          allowClear: true,
        },
      },
      settlement_id: {
        type: 'string',
        title: 'JS单ID',
        ui: { placeholder: '请输入JS单ID' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      creator_id: {
        type: 'string',
        title: '区域经理ID',
        ui: { placeholder: '请输入区域经理ID' },
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理名称' },
      },
      customer_id: {
        type: 'string',
        title: '业务员ID',
        ui: { placeholder: '请输入业务员ID' },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员名称' },
      },
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: { placeholder: '请输入推广人ID' },
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人名称' },
      },
      payee_name: {
        type: 'string',
        title: '收款人',
        ui: { placeholder: '请输入收款人名称' },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司名称' },
      },
      fy_types: {
        type: 'string',
        title: '费用形式',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择费用形式',
        },
      },
      fk_types: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FK_TYPE'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择类型' },
      },
      pk_date_from: {
        type: 'string',
        title: '排款日期起',
        ui: {
          widget: 'date',
          end: 'pk_date_to',
        },
      },
      pk_date_to: {
        type: 'string',
        title: '排款日期止',
        ui: { widget: 'date' },
      },
      // 付款日期搜索PX
      pay_date_from: {
        type: 'string',
        title: '付款日期起',
        ui: {
          widget: 'date',
          end: 'pay_date_to',
        },
      },
      pay_date_to: {
        type: 'string',
        title: '付款日期止',
        ui: { widget: 'date' },
      },
      bill_office: {
        type: 'string',
        title: '开票单位',
        ui: { placehoder: '请输入开票单位' },
      },
      oa_no: {
        type: 'string',
        title: 'OA流水号',
        ui: { placeholder: '请输入OA流水号' },
      },
      'region[]': {
        type: 'string',
        title: '开户所在地',
        enum: this.cacheService.getNone('district'),
        ui: {
          widget: 'cascader',
          placeholder: '请选择开户所在地',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      payee_type: {
        type: 'string',
        title: '收款人类型',
        enum: this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择收款人类型',
        },
      },
      is_company: {
        type: 'string',
        title: '是否公司',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否公司',
        },
      },
      have_pk_date: {
        type: 'string',
        title: '排款日期有无',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择排款日期有无',
        },
      },
      memo: {
        type: 'string',
        title: '备注',
        ui: {
          widget: 'textarea',
          autosize: { minRows: 2, maxRows: 6 },
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '序号', index: 'id', width: '60px', fixed: 'left' },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: 'JS单号',
      index: 'settlement_id',
      type: 'link',
      fixed: 'left',
      width: '60px',
      click: (record: STData) => {
        this.router.navigate(['/settlement/apply', record.settlement_id]);
      },
    },
    { title: '付款信息', index: 'merge.name', render: 'merge' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '业务员', index: 'customer.name', render: 'customer' },
    { title: '推广人', index: 'promoter.name' },
    {
      title: '费用形式',
      index: 'fy_type_name',
      filter: {
        key: 'fy_types',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'],
          'label',
          'value',
        ),
        multiple: true,
      },
    },
    {
      title: '类型',
      index: 'fk_type_name',
      filter: {
        key: 'fk_types',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SETTLEMENT.FK_TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '付款金额',
      index: 'fk_money',
      key: 'fkMoney',
      statistical: { type: 'sum', currency: false },
    },
    { title: '收款人', index: 'name' },
    { title: '身份证号', index: 'id_card_no' },
    { title: '联系电话', index: 'payee.mobile', render: 'mobile', },
    {
      title: '是否公司',
      index: 'payee.is_company',
      type: 'yn',
      yn: { truth: 1 },
      filter: {
        key: 'is_company',
        multiple: false,
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
      },
    },
    {
      title: '收款人类型',
      index: 'payee.type_name',
      filter: {
        key: 'payee_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SALERECORD.PAYEE.TYPE'],
          'label',
          'value',
        ),
      },
    },
    { title: '开户所在地', render: 'region' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '银行账号', index: 'bank_account' },
    { title: '付款汇总ID', index: 'merge.id', render: 'mergeRecord' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: 'JS单最后更新日期', index: 'settlement_updated_at' },
    {
      title: { text: 'JS会计办结时间', optionalHelp: '(正序)' },
      index: 's3_at',
    },
    {
      title: '排款日期', index: 'pk_at',
      filter: {
        key: 'have_pk_date',
        multiple: false,
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
      },
    },
    { title: '付款日期', index: 'pay_at' },
    { title: '开票单位', index: 'bill_office', filter: { type: 'keyword' } },
    {
      title: 'OA流水单号',
      index: 'oa_no',
      filter: {
        type: 'keyword',
        key: 'oa_no',
      },
    },
  ];

  @ViewChild('popconfirm', { static: false }) popconfirm; // 静态

  constructor(
    private _injector: Injector,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 付款汇总栏目配置 */
  mergeColumn: any[] = [
    { title: '类型', index: 'fk_type_name' },
    { title: '收款人姓名', index: 'name' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '银行账号', index: 'bank_account' },
    { title: '付款金额', index: 'amount' },
    { title: '创建人', index: 'creator.name' },
    { title: '付款', index: 'payer.name' },
    { title: '付款日期', index: 'pay_at' },
    { title: 'JS单/会计审核/排款日期', index: 'payees' },
    { title: 'OA流水单号', index: 'oa_no' },
  ];

  /** 求和已选择的付款金额 */
  get fkMoneySum(): number {
    return sumBy(this.selectedRows, item =>
      !!item.fk_money ? parseFloat(item.fk_money) : 0,
    );
  }

  /** 修改排款日期 */
  edit_pk(): void {
    this.modal
      .createStatic(
        SettlementPayeeEditComponent,
        { i: {}, listItemData: this.selectedRows },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /** 修改OA流水单号 */
  edit_oa(): void {
    this.modal
      .createStatic(
        SettlementPayeeEditOAComponent,
        { i: {}, listItemData: this.selectedRows },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 合并记录
   * @param {number} id
   */
  mergeRecord(value, id: number): void {
    if (value) {
      this._settlementApplyService
        .getPayMergeList({ id: id })
        .subscribe(res => {
          if (res.code === 0) {
            this.mergeData = res.data[0];
          }
        });
    } else {
      this.mergeData = null;
    }
  }

  /**
   * 所属公司去重
   * @returns {any[]}
   */
  get sysCompanyWeight(): any[] {
    return uniqBy(this.selectedRows, o => o.sys_company.id);
  }

  /** 判断合并 */
  beforeMerge(): void {
    let rows: any[] = this.selectedRows;

    //【费用形式】为【其他】
    const hasOthers = rows.filter(item => item.fy_type == 5);

    if (hasOthers.length && rows.length != hasOthers.length) {
      this.errorService.message.error('选择中有"其他"费用方式，请先筛选！');
    } else {
      // 显示确认弹框
      this.popconfirm.show();
    }
  }

  /** 合并 */
  merge(): void {
    let rows: any[] = this.selectedRows;
    let ids: number[] = this.getRowCheckIds();

    //【费用形式】为【其他】
    const hasOthers = rows.filter(item => item.fy_type == 5);

    if (!hasOthers.length) {
      this._settlementApplyService.payMergeAdd(ids).subscribe(res => {
        if (res.code === 0) {
          this.reload();
        }
      });
    } else if (rows.length == hasOthers.length) {
      //总付款金额
      let total_amount: number = 0;
      rows.map(item => {
        total_amount += Number(item.fk_money);
      });

      this.modal
        .create(
          SettlementPayeeEditMergeComponent,
          {
            record: {
              ids,
              total_amount,
            },
          },
          { size: 'md' },
        )
        .subscribe(() => { });
    } else {
      this.errorService.message.error('选择中有"其他"费用方式，请先筛选！');
    }
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._settlementApplyService.payeeRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
