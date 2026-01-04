import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { first } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { RecognitionPaymentconfirmitemEditBatchComponent } from '../../paymentconfirmitem/edit-batch/edit-batch.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { PaymentConfirmService } from '../../../../service/paymentconfirm.service';
import { NzMessageService } from 'ng-zorro-antd';
import { RecognitionPaymentconfirmEditComponent } from '../edit/edit.component';
import { filterSysCompany } from '../../../../utils/utils';
import { RecognitionPaymentconfirmCorrectBankComponent } from '../correct-bank/correct-bank.component';

@Component({
  selector: 'app-recognition-paymentconfirm-list',
  templateUrl: './list.component.html',
})
export class RecognitionPaymentconfirmListComponent extends TableBasis implements OnInit {
  url: string = '/payment/dh/list';
  exportUrl: string = '/payment/dh/export';

  searchSchema: SFSchema = {
    properties: {
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      hbj: {
        type: 'string',
        title: '行标记',
        ui: { placeholder: '请输入行标记' },
      },
      dk_no: {
        type: 'string',
        title: '到款单号',
        ui: { placeholder: '请输入到款单号' },
      },
      jy_date_from: {
        type: 'string',
        title: '交易时间',
        ui: {
          widget: 'date',
          end: 'jy_date_to'
        },
      },
      jy_date_to: {
        type: 'string',
        title: '交易时间',
        ui: {
          widget: 'date',
        },
      },
      delivery_company_id: {
        type: 'string',
        title: '客户编码',
        ui: { placeholder: '请输入客户编码' },
      },
      delivery_company_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' },
      },
      qr_state: {
        type: 'string',
        title: '审核',
        enum: [
          { label: '已审核', value: 1 },
          { label: '未审核', value: 0 },
        ],
        ui: {
          placeholder: '请选择审核状态',
          widget: 'select',
          allowClear: true,
        },
      },
      has_ye: {
        type: 'string',
        title: '剩余金额',
        enum: [
          { label: '有余额', value: 1 },
          { label: '无余额', value: 0 },
        ],
        ui: {
          placeholder: '请选择剩余金额',
          widget: 'select',
          allowClear: true,
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'autoID', index: 'id' },
    { title: '到款单号', index: 'dk_no' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value').map((m, i) => {
          if (i === 0) {
            m.checked = true;
          }
          return m;
        }),
        multiple: true,
      }
    },
    { title: '配送公司', index: 'cus_name', render: 'cus_name', sort: true, },
    { title: '对方名称', index: 'recipient', sort: true, },
    { title: '交易日期', index: 'jy_date' },
    { title: '行标记', index: 'hbj', sort: true, },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'qr_money' },
    {
      title: '剩余金额', index: 'ye_money',
      filter: {
        key: 'has_ye',
        menus: [
          { text: '有余额', value: 1, checked: true },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '银行名称', index: 'bank_name', render: 'bank_name' },
    {
      title: '审核状态',
      index: 'qr_state',
      type: 'tag',
      filter: {
        menus: [
          { text: '未审核', value: 0 },
          { text: '已审核', value: 1 },
        ],
        multiple: false,
      },
      tag: {
        1: { text: '已审核', color: 'green' },
        0: { text: '未审核', color: '' },
      }
    },
    { title: '审核人', index: 'verifier.name', render: 'verifier' },
    {
      title: '操作',
      width: '60px',
      fixed: 'right',
      acl: {
        ability: ['payment.dh']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(RecognitionPaymentconfirmEditComponent, { record, i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '认款',
          iif: (item) => item._auth.rk,
          click: (item: any) => {
            this.router.navigate(['/recognition/paymentconfirm', item.id], { queryParams: { sys_company_id: item.sys_company_id } });
          }
        },
      ]
    }
  ];

  constructor(private _injector: Injector,
    private _paymentConfirmService: PaymentConfirmService,
    public msg: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.defaultSearch(this.searchSchema)
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'paymentconfirm') {
        this.st.reload();
      }
    });
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(RecognitionPaymentconfirmEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 批量认款
   */
  batchAdd(flag): void {
    for (const ele of this.selectedRows) {
      for (const item of this.selectedRows) {
        if (ele.sys_company_id != item.sys_company_id) {
          this.msg.info('请选择相同的所属公司~');
          return
        }
      }
    }
    this.modal.createStatic(RecognitionPaymentconfirmitemEditBatchComponent,
      {
        i: { id: 0 },
        isCommon: flag,
        sysCompany: first(this.selectedRows).sys_company,
        dh_payment_autoids: this.selectedRows.map(m => m.id)
      }, {
      size: 'md'
    }).subscribe(() => this.reload());
  }

  /**
   * 批改银行
   */
  correctBank(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal.createStatic(RecognitionPaymentconfirmCorrectBankComponent,
      {
        i: { id: 0 },
        ids,
        isType: 'dh'
      }, {
      size: 'md'
    }).subscribe(() => this.reload());
  }


  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '电汇信息',
        url: '/payment/dh/import',
        tempUrl: '/payment/dh/import_tpl',
        tempParams: {},
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /**
 * 审核
 * @param {boolean} value
 */
  auditing(value: boolean): void {
    const ids: number[] = this.getRowCheckIds();
    this._paymentConfirmService.mainVerify(ids, value).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**
 * 校验公司
 */
  verificationCompany(): void {
    this._paymentConfirmService.verificationCompany().subscribe((res) => {
      if (res.code === 0) {
        this.msg.success(res.msg);
        this.reload();
      }
    });
  }
  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._paymentConfirmService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
