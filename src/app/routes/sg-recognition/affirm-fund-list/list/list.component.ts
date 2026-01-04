import { Component, OnInit, AfterViewInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STColumnFilterMenu } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RecognitionBase } from '../../sg-recognition.base';
import { UFService } from '../../../../service/uf.service';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
import { SgRecognitionTransferSgRefundApplyEditComponent } from '../../transfer/refund-edit/edit.component';
import { SgRecognitionTransferSgEditComponent } from '../../transfer/transfer-edit/edit.component';
import { NzMessageService } from 'ng-zorro-antd/message';
import { first, isEmpty, merge, groupBy } from 'lodash';
import { TransferHkdkPrint } from '../../../../shared/prints-tpl/transfer-khdk/transfer-hkdk.print';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { TransfersSgdkCheckSingle } from '../../check-single/sgdk-check-single';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-sg-recognition-affirm-fund-list-list',
  templateUrl: './list.component.html',
  styleUrls: ['../affirm-fund-list.less'],
  providers: [FullSpinService],
})
export class SgRecognitionPaymentconfirmlistListListComponent extends RecognitionBase
  implements OnInit, AfterViewInit {
  url: string = '/sg/payment/dtl/list';
  exportUrl: string = '/sg/payment/dtl/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  /** 筛选所属公司 */
  filterSysCompanyId: number = this.userBindSysCompany[0].id;
  // 查询参数
  params: any = {
    sys_company_id: this.filterSysCompanyId,
  };
  /** 所属公司 */
  sysCompanyOptions = filterSysCompany(this.cacheService.getNone('companies'));
  // 部门数据
  deptData: any[] = [];
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
        },
      },
      dk_no: {
        type: 'string',
        title: '到款单ID',
        ui: { placeholder: '请输入到款单ID' },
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
          dropdownStyle: {
            height: '50vh',
            'overflow-y': 'auto',
          },
        },
      },
      manager_id: {
        type: 'string',
        title: '区域经理ID',
        ui: { placeholder: '请填写区域经理ID' },
      },
      manager_name: {
        type: 'string',
        title: '区域经理名称',
        ui: { placeholder: '请填写区域经理名称' },
      },
      operator_id: {
        type: 'string',
        title: '业务员ID',
        ui: { placeholder: '请填写业务员ID' },
      },
      operator_name: {
        type: 'string',
        title: '业务员名称',
        ui: { placeholder: '请填写业务员名称' },
      },
      delivery_company_id: {
        type: 'string',
        title: '配送公司ID',
        ui: { placeholder: '请填写配送公司ID' },
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司名称',
        ui: { placeholder: '请填写配送公司名称' },
      },
      payer: {
        type: 'string',
        title: '打款人名称',
        ui: { placeholder: '请填写打款人名称' },
      },
      skxtype: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
        ui: {
          placeholder: '请选择款项类型',
          widget: 'select',
          allowClear: true,
        },
      },
      qr_state: {
        type: 'string',
        title: '审核状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择审核状态' },
      },
      verify_at_from: {
        type: 'string',
        title: '审核日期',
        ui: { widget: 'date', end: 'verify_at_to' },
      },
      verify_at_to: {
        type: 'string',
        title: '审核日期',
        ui: { widget: 'date', end: 'verify_at_to' },
      },
      jy_date_from: {
        type: 'string',
        title: '交易时间',
        ui: { widget: 'date', end: 'jy_date_to' },
      },
      jy_date_to: {
        type: 'string',
        title: '交易时间',
        ui: { widget: 'date', end: 'jy_date_to' },
      },

    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'ID', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '100px', fixed: 'left' },
    { title: '到款单ID', index: 'dk_no' },
    { title: '所属公司', index: 'sys_company.name' },
    {
      title: '打印状态', index: '_print_count', format: (item) => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [{ text: '未打印', value: 0 }, { text: '已打印', value: 1 }],
        multiple: false,
      }
    },
    {
      title: '审核状态', index: 'qr_state_name',
      filter: {
        key: 'qr_state',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SG.PAYMENT.QR.STATE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '到款单号', index: 'payment.dk_no' },
    {
      title: '打款人', render: 'payment', filter: {
        type: 'keyword',
        key: 'payer',
      },
    },
    {
      title: '款项类型',
      index: 'skxtype_name',
      render: 'skxtype_name',
      filter: {
        key: 'skxtype',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '单位名称', index: 'cus_name', render: 'cus_name' },
    {
      title: '业务员名称',
      index: 'operator',
      render: 'operator',
      filter: {
        type: 'keyword',
        key: 'operator_name',
      },
    },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'payment.qr_money' },
    { title: '待确认金额', index: 'ye_money' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '核销金额', index: 'hx_money', render: 'hx_money' },
    {
      title: '可用金额', index: 'no_hx_money', filter: {
        key: 'has_ye',
        menus: [
          { text: '有余额', value: 1 },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      },
      key: 'no_hx_money',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '区域经理',
      index: 'manager',
      render: 'manager',
      filter: { type: 'keyword', key: 'manager_name' },
    },
    { title: '部门名称', index: 'dept_name', renderTitle: 'dept', render: 'dept' },
    { title: '创建人', index: 'creator', render: 'creator' },
    { title: '确认日期', sort: true, type: 'date', index: 'created_at' },
    { title: '审核人', index: 'verifier', render: 'verifier' },
    { title: '审核日期', sort: true, type: 'date', index: 'verify_at' },
    { title: 'JS会计', index: 'jskj', render: 'jskj' },
    { title: '生单状态', index: 'sd_state_name' },
    { title: '交易日期', sort: true, index: 'jy_date' },
    { title: '行标记', index: 'hbj' },
    { title: '备注', index: 'remark', render: 'remark' },
    {
      title: '操作',
      width: '60px',
      fixed: 'right',
      buttons: [
        {
          acl: {
            ability: ['sg.rk.dtl.print'],
          },
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          click: (record: any) => {
            this.modal.createStatic(TransferHkdkPrint, {
              extraData: {
                id: record.id,
                creator: record.manager,
                created_at: record.verify_at,
                isBottomData: 'sgrk',
                hbj: record.hbj,
                skxtype: record.skxtype_name,
              },
              dtlData: {
                cpersonname: this.deepGet(record, 'operator.name'),
                ccusname: this.deepGet(record, 'company.name'),
                region: '',
                hk_date: record.jy_date,
                bank: '',
                amount: record.iqrmoney,
                hk_user: this.deepGet(record, 'payment.payer.name'),
                cdepname: record.dept_name,
                memo: record.remark,
              },
              printParams: { type: 20, model_id: record.id }
            }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-SG认款单:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        }
      ],
    }
  ];

  constructor(
    private _UFService: UFService,
    private _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
    private message: NzMessageService,
    public fullSpinService: FullSpinService
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
    this.STConfig.req.lazyLoad = true;
    this._UFService.deptSelect().subscribe((data: any[]) => {
      this.deptData = data;
    });
  }

  ngAfterViewInit(): void {
    if (isEmpty(this.listQueryParams)) {
      setTimeout(() => {
        this.reload();
      }, 100);
    }
  }
  // 退款
  sgRefund() {
    let status = this.selectedRows.every((ele, index) => {
      return ele.sys_company_id === this.selectedRows[0].sys_company_id && ele.skxtype === this.selectedRows[0].skxtype &&
        ele.payment.payer_id === this.selectedRows[0].payment.payer_id && ele.dept_id === this.selectedRows[0].dept_id;
    })
    if (!status) {
      this.message.info('批量选中的行记录中的所属公司、款项类型、打款人、部门必须一致!');
      return
    }
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SgRecognitionTransferSgRefundApplyEditComponent, {
        i: { id: 0 }, ids: ids, type: 'sg_rk',
        sys_company_id: this.filterSysCompanyId
      }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }
  //转款
  sgTransfer() {
    let status = this.selectedRows.every((ele, index) => {
      return ele.sys_company_id === this.selectedRows[0].sys_company_id && ele.skxtype === this.selectedRows[0].skxtype &&
        ele.payment.payer_id === this.selectedRows[0].payment.payer_id && ele.dept_id === this.selectedRows[0].dept_id;
    })
    if (!status) {
      this.message.info('批量选中的行记录中的所属公司、款项类型、打款人、部门必须一致!');
      return
    }
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SgRecognitionTransferSgEditComponent, {
        i: { id: 0 }, ids: ids, type: 'sg_rk',
        sys_company_id: this.filterSysCompanyId, selectedFirstRows: first(this.selectedRows)
      }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }
  /**
   * 表头所属公司筛选
   * @param {number|number[]}
   * @returns {void}
   */
  sysCompanyChange(value: number | number[]): void {
    this.params.sys_company_id = value;
    this.st.reload({ sys_company_id: value });
  }

  /**
   * 数据转换
   * @param {any[]} items
   * @returns {SFSchemaEnumType[]}
   */
  transform(items: any[], showKey: string = 'text'): STColumnFilterMenu[] {
    const keys = Object.keys(items);
    return keys.map(k => {
      return { [showKey]: k, value: items[k] };
    });
  }

  /**
   * 审核
   * @param {boolean} isAudit (审批: true ｜ 弃审: false)
   */
  auditing(isAudit: boolean): void {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.paymentDtlVerify(ids, isAudit).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService
      .paymentDtlRemove(ids)
      .subscribe(res => {
        if (res.code === 0) {
          this.reload();
        }
      });
  }

  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['recognition/hkhx'], {
      queryParams: { sg_rk_id: data.id, pi: 1 },
    });
  }

  /**
* 批量打印-审单
* @returns {void}
*/
  checkSingle(): void {
    this.fullSpinService.createOpen();
    this._sgRecognitionService
      .getRkSgDtlList({ ids: this.selectedRows.map(m => m.id).join(',') })
      .subscribe(res => {
        this.fullSpinService.close();
        this.selectedRows.forEach(item => {
          if (Array.isArray(res.data)) {
            res.data.forEach(value => {
              if (item.id == value.id) {
                merge(value, { main: item });
              }
            });
          }
        });
        if (res.code === 0) {
          this.modal
            .createStatic(
              TransfersSgdkCheckSingle,
              {
                printTplClass: TransferHkdkPrint,
                title: 'SG认款单',
                data: groupBy(res.data, o => o.id),
                type: 20,
                columns: [
                  { title: '业务经办人', index: 'operator.name' },
                  { title: '单位名称', index: 'company.name' },
                  { title: '区域', index: '' },
                  { title: '汇款日期', index: 'jy_date' },
                  { title: '汇入行', index: '' },
                  { title: '汇入金额', index: 'iqrmoney' },
                  { title: '汇款人(或单位)', index: 'payment.payer.name' },
                  { title: '部门', index: 'dept_name' },
                  { title: '备注', index: 'remark' },
                ],
              },
              { size: 1200 },
            )
            .subscribe(() => this.reload());
        }
      });
  }
}
