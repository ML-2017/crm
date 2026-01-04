import { Component, OnInit, AfterViewInit, Injector, ViewChild } from '@angular/core';
import { STColumn, STColumnFilterMenu } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RecognitionBase } from '../../recognition.base';
import { isEmpty } from 'lodash';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { UFService } from '../../../../service/uf.service';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { NzModalService } from 'ng-zorro-antd/modal';
import { filterSysCompany } from '../../../../utils/utils';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-recognition-paymentconfirmlist-list',
  templateUrl: './list.component.html',
  styleUrls: ['../paymentconfirmlist.less'],
})
export class RecognitionPaymentconfirmlistListComponent extends RecognitionBase
  implements OnInit, AfterViewInit {
  url: string = '/payment/dh/dtl/list';
  exportUrl: string = '/payment/dh/dtl/export';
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

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      dk_no: {
        type: 'string',
        title: '到款单号',
        ui: { placeholder: '请输入到款单号' },
      },
      dh_payment_id: {
        type: 'string',
        title: '到款单ID',
        ui: { placeholder: '请输入到款单ID' },
      },
      verify_at_from: {
        type: 'string',
        title: '确认日期',
        ui: { widget: 'date', end: 'verify_at_to' },
      },
      verify_at_to: {
        type: 'string',
        title: '确认日期',
        ui: { widget: 'date', end: 'verify_at_to' },
      },
      is_verified: {
        type: 'string',
        title: '是否审核',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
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
      ckxtype: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['HONOR_CHECK.CKXTYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择款项类型',
          allowClear: true,
        },
      },
      available_amount_gt_0: {
        type: 'string',
        title: '可用金额',
        enum: [
          { label: '有余额', value: 1 },
          { label: '无余额', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'ID', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '100px', fixed: 'left' },
    { title: '到款单ID', index: 'dh_payment_id' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '审核状态', render: 'status' },
    { title: '到款单号', index: 'payment.dk_no' },
    { title: '配送公司', index: 'cus_name', render: 'cus_name' },
    { title: '汇入行', index: 'payment.bank_name' },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'payment.qr_money' },
    { title: '待确认金额', index: 'ye_money' },
    { title: '确认金额', index: 'iqrmoney' },
    { title: '推广保证金', index: 'tg_bond_money' },
    { title: '核销金额', index: 'hx_money', render: 'hx_money' },
    {
      title: '可用金额', index: 'no_hx_money',
      filter: {
        key: 'available_amount_gt_0',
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
      title: '业务员名称',
      index: 'operator',
      render: 'operator',
      filter: {
        type: 'keyword',
        key: 'operator_name',
      },
    },
    {
      title: '区域经理',
      index: 'manager',
      render: 'manager',
      filter: { type: 'keyword', key: 'manager_name' },
    },
    {
      title: '部门名称',
      index: 'dept_name',
      filter: { type: 'keyword', key: 'dept_name' },
    },
    {
      title: '款项类型',
      index: 'ckxtype',
      render: 'ckxtype',
      filter: {
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['HONOR_CHECK.CKXTYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '还借支类别',
      index: 'cjztype',
      render: 'cjztype',
      filter: {
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['HONOR_CHECK.CJZTYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '确认人', index: 'creator', render: 'creator' },
    { title: '确认日期', sort: true, type: 'date', index: 'created_at' },
    { title: '审核人', index: 'verifier', render: 'verifier' },
    { title: '审核日期', sort: true, type: 'date', index: 'verify_at' },
    { title: '生单状态', index: 'sd_state_name' },
    { title: '交易日期', sort: true, index: 'jy_date' },
    { title: '行标记', index: 'hbj' },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '核销',
          iif: item => item._auth.hx,
          click: record => {
            // 自动筛选出同部门、业务员、配送公司、核销状态为未核销、付款方式为“部门借支、有推广保证金授信、无推广保证金授信、非两票制客户授信”的数据。
            this.router.navigateByUrl(
              `/marketing/invoice?skip=1&dept_ids[]=${record.dept_id}&operator_id=${record.operator_id}&delivery_company_id=${record.delivery_company_id}`,
            );
          },
        },
        {
          text: '开单',
          iif: item => item._auth.kd,
          click: record => {
            // 自动筛选当前业务员、配送公司的数据。
            this.router.navigateByUrl(
              `/marketing/salereq?operator_id=${record.operator_id}&delivery_company_id=${record.delivery_company_id}&sys_company_id=${record.sys_company_id}`,
            );
          },
        },
      ],
    },
  ];

  constructor(
    private _UFService: UFService,
    private _paymentConfirmService: PaymentConfirmService,
    private _nzModalService: NzModalService,
    private _injector: Injector,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.filterSysCompanyId = Number(params.sys_company_id)
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    this.STConfig.req.lazyLoad = true;
    this._UFService.deptSelect().subscribe((data: any[]) => {
      this.deptData = data;
    });
  }

  ngAfterViewInit(): void {
    if (isEmpty(this.listQueryParams) || this.listQueryParams.operator_id) {
      setTimeout(() => {
        this.reload();
      }, 100);
    }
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
    const params: RecognitionCheckParams = {
      ids: this.getRowCheckFieldValue('id'),
      audit: isAudit,
      sys_company_id: this.filterSysCompanyId,
    };
    this._paymentConfirmService.verify(params).subscribe(res => {
      if (res.code === 0) {
        this.reload();
        if (res.data[1].length > 0) {
          let msg = '';
          res.data[1].forEach(ele => {
            msg += `<p>${ele}</p>`;
          });
          this._nzModalService.warning({
            nzTitle: res.data[0],
            nzContent: msg,
          });
        }
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] | string[] = this.getRowCheckFieldValue('id');
    this._paymentConfirmService
      .removeDhDtl(ids, this.filterSysCompanyId)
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
      queryParams: { dh_id: data.id, pi: 1 },
    });
  }
}
