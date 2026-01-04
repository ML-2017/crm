import { Component, OnInit, AfterViewInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzMessageService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { BondService } from '../../../../service/bond.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { BondListEditDtlComponent } from '../edit-dtl/edit-dtl.component';
import { TransferHkdkPrint } from '../../../../shared/prints-tpl/transfer-khdk/transfer-hkdk.print';
import { TransferHkdkBatchPrint } from '../../../../shared/prints-tpl/transfer-khdk-batch/transfer-hkdk-batch.print';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-bond-list-dtl-list',
  templateUrl: './dtl-list.component.html',
})
export class BondListDtlListComponent extends TableBasis implements OnInit, AfterViewInit {
  url: string = null;
  exportUrl: string = '/bond/dtl/export';
  record: any;
  /** 是否审批: 审批状态下隐藏一些功能按钮 */
  is_verify: boolean = false;
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  isShowVerify = true
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      customer: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员',
        },
      },
      manager: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理',
        },
      },
      company: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        },
      },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BOND.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择类型',
          allowClear: true,
        },
      },
      source_id: {
        type: 'string',
        title: '来源单号',
        ui: {
          placeholder: '请输入来源单号',
        },
      },

      status: {
        type: 'string',
        title: '状态',
        enum: [{ label: '已生效', value: 1 }, { label: '未生效', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        },
      },
      deal_time_from: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date', end: 'deal_time_to', format: 'YYYY-MM-DD' },
      },
      deal_time_to: {
        type: 'string',
        title: '失效日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left' },
    {
      title: '所属公司', index: 'bond.sys_company_name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '打印状态', index: '_print_count', format: (item) => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [{ text: '未打印', value: 0 }, { text: '已打印', value: 1 }],
        multiple: false,
      }
    },
    {
      title: '状态', index: 'status', type: 'badge',
      badge: {
        1: { text: '已生效', color: 'success' },
        0: { text: '未生效', color: 'error' },
      },
      filter: {
        multiple: false,
        menus: [{ text: '已生效', value: 1 }, { text: '未生效', value: 0 }],
      },
    },
    { title: '交易日期', index: 'deal_time', renderTitle: 'dealTime' },
    { title: '部门', index: 'dept_name', render: 'dept', renderTitle: 'dept' },
    {
      title: '类型', index: 'type',
      format: (item) => {
        return this.cacheService.getNone('ddl')['BOND.TYPE'].filter((v) => v.value == item.type)[0].label;
      },
      filter: {
        key: 'type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.TYPE'], 'label', 'value'),
      },
    },
    {
      title: '来源', index: 'source_type_name',
      filter: {
        key: 'source',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'], 'label', 'value'),
      },
    },
    {
      title: '来源单号', index: 'source_id', filter: { type: 'keyword' }, type: 'link',
      click: (item) => {
        // 2->销售申请 3->销售申请 4->保证金退款 5->保证金转货款 6->承兑认款明细 8->电汇认款明细 9->货款转保证金 10->客户到款 11-> 营销转款
        switch (item.source_type) {
          case 2:
            this.router.navigate(['/marketing/salereq', item.source_id]);
            break;
          case 3:
            this.router.navigate(['/marketing/salereq', item.source_id]);
            break;
          case 4:
            this.router.navigate(['/transfers/refundmment-bail', item.source_id]);
            break;
          case 5:
            this.router.navigate(['/transfers/margin-turn-money', item.source_id]);
            break;
          case 6:
            this.router.navigateByUrl(`/recognition/honorcheckitem?id=${item.source_id}`);
            break;
          case 8:
            this.router.navigateByUrl(`/recognition/paymentconfirmlist?id=${item.source_id}`);
            break;
          case 9:
            this.router.navigateByUrl(`/transfers/money-turn-margin/${item.source_id}`);
            break;
          case 10:
            this.router.navigateByUrl(`/transfers/customer-payment/${item.source_id}`);
            break;
          case 11:
            this.router.navigateByUrl(`/transfers/transfer-payment/${item.source_id}`);
            break;
          case 12:
            this.router.navigate(['/sg-recognition/affirm-fund-list'], { queryParams: { id: item.source_id, pi: 1 } });
            break;
          case 13:
            this.router.navigate(['/sg-recognition/sg-transfer-apply', item.source_id]);
            break;
          case 14:
            this.router.navigate(['/sg-recognition/sg-refund-apply', item.source_id]);
            break;
          case 15:
            this.router.navigate(['/sg-recognition/sg-transfer-apply', item.source_id]);
            break;
          default:
            this.msg.info('不是有效单号');
            break;
        }
      },
    },
    { title: '审批状态', index: '_flow.status_name' },
    { title: '业务员', index: 'operator_id', render: 'operator' },
    { title: '金额', index: 'money', key: 'money', statistical: { type: 'sum', currency: false } },
    { title: '区域经理', index: 'manager_name', render: 'manager', filter: { type: 'keyword', key: 'manager' } },
    { title: '配送公司', index: 'delivery_company_name', render: 'company', filter: { type: 'keyword', key: 'company' } },
    {
      title: '到款编号', index: 'dk_code', render: 'dk_code',
      filter: {
        multiple: false,
        menus: [{ text: '有到款编号', value: 1 }, { text: '无到款编号', value: 2 }],
      }
    },
    { title: '实际打款人', index: 'real_payee' },
    { title: '账号', index: 'bank_name' },
    { title: '协议编码', index: 'agreement' },
    { title: '生效日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'begin_time' },
    { title: '失效日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'end_time' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          iif: (item) => !!item.dk_code,
          click: (record: any) => {
            this.modal.createStatic(TransferHkdkPrint, {
              extraData: {
                id: record.id,
                creator: { id: record.manager_id, name: record.manager_name },
                updater: record.updater,
                dk_code: record.dk_code,
                created_at: record.created_at,
                isBottomData: 'updater',
                sys_company_id: record.bond.sys_company_id
              },
              dtlData: {
                cpersonname: record.operator_name,                   // 业务经办人
                ccusname: record.delivery_company_name,        // 单位名称
                region: record.province.name,                    // 区域
                hk_date: record.deal_time,                     // 汇款日期
                bank: record.bank_name,                        // 汇入行
                amount: record.money,                          // 汇入金额
                hk_user: record.real_payee,                    // 汇款人(或单位)
                cdepname: record.dept_name,                    // 部门
                memo: record.memo,                             // 备注
              },
              printParams: { type: 14, model_id: record.id }
            }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-客户到款通知单:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        },
        {
          acl: {
            ability: ['bond.edit']
          },
          text: '编辑',
          iif: (item) => item._auth.edit && !this.is_verify,
          click: (record) => {
            this.modal.create(BondListEditDtlComponent, { record, mainId: this.record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    public msg: NzMessageService,
    private _injector: Injector,
    public _bondService: BondService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.scroll = { x: '2360px' };
    this.STConfig.req.lazyLoad = true;
    if (!this.is_verify) {
      this.url = '/bond/dtl/list';
    } else {
      this.url = '/bond/dtl/verify_list';
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.reload();
    }, 100);
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BondListEditDtlComponent, { i: { id: 0 }, mainNo: this.record }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 
   * 编辑细单单个字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editDtlChange(value, item, instance): void {
    let params: any = {
      deal_time: item.deal_time,
      source_type: item.source_type,
      status: item.status,
      money: item.money,
      manager_id: item.manager_id,
      delivery_company_id: item.delivery_company_id,
      real_payee: item.real_payee,
      account: item.account,
      agreement: item.agreement,
      begin_time: item.begin_time,
      end_time: item.end_time,
      dk_code: value.dk_code,
      memo: item.memo,
    };
    this._bondService.editDtl(item.id, params).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 
   * 审核
   * @param {number} value 1 审核 0 弃审
   */
  verify(value): void {
    let ids: number[] = this.getRowCheckIds();
    this._bondService.dtlVerify(ids, value).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 检查打印数据是否包含不可打印项, 有返回[true], 没有返回[false]
   * @returns {boolean}
   */
  get isIncludeNotPrint(): boolean {
    return this.selectedRows.length < 1 || this.selectedRows.some(v => !v.dk_code);
  }

  /**
 * 检查选择数据是否包含不可弃审, 有返回[true], 没有返回[false]
 * @returns {boolean}
 */
  get isIncludeNotHand(): boolean {
    return this.selectedRows.length < 1 || this.selectedRows.some(v => v.status == 0);
  }

  /**
   * 筛选不可打印项数据ID
   * @returns {number[]}
   */
  get filterNotPrintData(): number[] {
    return this.selectedRows.filter(v => !v.dk_code).map(m => m.id);
  }

  /** 批量打印 */
  batchPrint(): void {
    let ids = this.selectedRows.filter(v => !!v.dk_code).map(m => m.id).join(',');
    this.modal.createStatic(TransferHkdkBatchPrint, {
      dtlData: this.selectedRows.filter(v => !!v.dk_code),
      printParams: { type: 14, model_id: ids },
    }, {
      size: 'md',
      modalOptions: { nzTitle: `<span class="text-truncate width-lg d-inline-block" title="单号:${ids}">批量打印-客户到款通知单:#${ids}</span>` }
    }).subscribe();
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._bondService.removeDtl(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
