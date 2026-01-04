import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { first } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { filterSysCompany } from '../../../../utils/utils';
import { SgRecognitionAffirmFundEditmponent } from '../edit/edit.component';
import { SgRecognitionAffirmFundCorrectBankComponent } from '../correct-bank/correct-bank.component';
import { SgRecognitionBatchAffirmFundComponent } from '../batch-affirm-fund/batch-affirm-fund.component';

@Component({
  selector: 'app-sg-recognition-affirm-fund-list',
  templateUrl: './list.component.html',
})
export class SgRecognitionAffirmFundListComponent extends TableBasis implements OnInit {
  url: string = '/sg/payment/list';
  exportUrl: string = '/payment/cd/export';
  params = {};

  searchSchema: SFSchema = {
    properties: {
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
      payer: {
        type: 'string',
        title: '收款人',
        ui: { placeholder: '请输入收款人' },
      },
      qr_state: {
        type: 'string',
        title: '审核状态',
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
          // if (i === 0) {
          //   m.checked = true;
          // }
          return m;
        }),
        multiple: false,
      }
    },
    { title: '打款人', index: 'payer', render: 'payer', },
    { title: '交易日期', index: 'jy_date' },
    { title: '行标记', index: 'hbj', sort: true, },
    { title: '到款金额', index: 'dk_money' },
    { title: '累计确认金额', index: 'qr_money' },
    {
      title: '剩余金额',
      index: 'ye_money',
      filter: {
        key: 'has_ye',
        menus: [
          { text: '有余额', value: 1, checked: true },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      },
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
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SgRecognitionAffirmFundEditmponent, { record, i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '认款',
          iif: (item) => item._auth.rk,
          click: (item: any) => {
            this.router.navigate(['/sg-recognition/affirm-fund', item.id]);
          }
        },
      ],
    }
  ];

  constructor(
    public _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
    public msg: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.defaultSearch(this.searchSchema)
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
  }

  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: 'SG认款导入',
        url: '/sg/payment/import',
        tempUrl: '/sg/payment/import-tpl',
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
    this._sgRecognitionService.paymentVerify(ids, value).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**
   * 批改银行
   */
  correctBank(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal.createStatic(SgRecognitionAffirmFundCorrectBankComponent,
      {
        i: { id: 0 },
        ids,
      }, {
      size: 'md'
    }).subscribe(() => this.reload());
  }
  /**
   * 批量认款
   */
  batchAdd(): void {
    this.modal.createStatic(SgRecognitionBatchAffirmFundComponent,
      {
        i: { id: 0 },
        sys_company_id: first(this.selectedRows).sys_company.id,
        sg_payment_ids: this.selectedRows.map(m => m.id)
      }, {
      size: 'md'
    }).subscribe(() => this.reload());
  }
  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.paymentRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
