import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, } from '@delon/abc';
import { SFSchema, SFSchemaEnum } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ObtainQuotaEditComponent } from '../edit/edit.component';
import { ObtainQuotaChangeComponent } from '../change/change.component';
import { ObtainQuotaChangeListComponent } from '../changeList/change-list.component';
import { ObtainService } from '../../../../service/obtain.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { year, transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-obtain-quota-list',
  templateUrl: './list.component.html',
})
export class ObtainQuotaListComponent extends TableBasis implements OnInit {
  url: string = `/jz/quota/list`;
  exportUrl: string = '/jz/quota/export';
  /** 年份 */
  uploadYear: number = new Date().getFullYear();
  /** 年份选项 */
  uploadYearOptions: SFSchemaEnum[] = year(2018).map((m) => {
    return {
      label: `${m}年`,
      value: m,
    }
  });
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
      },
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
      year: {
        type: 'string',
        title: '年度',
        enum: this.uploadYearOptions,
        default: new Date().getFullYear(),
        ui: { widget: 'select', placeholder: '请选择年度', allowClear: true }
      },
      type: {
        type: 'string',
        title: '借支类别',
        enum: [{ label: '部门担保借支', value: 1 }, { label: '客户信用额度', value: 2 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择借支类别' }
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
      },
      updated_at_start: {
        type: 'string',
        title: '更新时间',
        ui: {
          widget: 'date',
          end: 'updated_at_end',
          format: 'YYYY-MM-DD',
        },
      },
      updated_at_end: {
        type: 'string',
        title: '更新时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', render: 'id', fixed: 'left', width: '60px' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '年度', index: 'year' },
    { title: '借支类别', index: 'type_name' },
    { title: '部门名称', index: 'dept.name', render: 'dept' },
    { title: '配送公司', index: 'company.name', render: 'company' },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    { title: '借支额度(元)', index: 'amount', render: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '付款期限(天)', index: 'payment_days', render: 'payment_days' },
    { title: '生效日期', index: 'begin_at' },
    { title: '失效日期', index: 'end_at' },
    { title: '回款周期', index: 'memo' },
    { title: '状态', index: 'status_name', render: 'status' },
    { title: '额度台账ID', index: 'quota_book_id' },
    { title: '更新人', index: 'updater.name', render: 'updater' },
    { title: '更新时间', index: 'updated_at' },
    { title: '末级部门', index: 'remark' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(ObtainQuotaEditComponent, { record, type: 'edit' }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '变更',
          iif: (item) => item._auth.change,
          click: (record) => {
            this.modal.create(ObtainQuotaEditComponent, { record, type: 'change' }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '调整期限',
          iif: (item) => item._auth.days_change,
          click: (record) => {
            this.modal.create(ObtainQuotaChangeComponent, { record, i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item.type == 2,
          text: (item) => `期限记录(${item.quota_days_log_count ? item.quota_days_log_count : 0})`,
          click: (record) => {
            this.modal.create(ObtainQuotaChangeListComponent, { record, i: { id: 0 } }, { size: 1200 }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,

    private obtainService: ObtainService) {
    super(_injector);
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params);
      });
    }
  }

  add(): void {
    this.modal
      .createStatic(ObtainQuotaEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 审核 */
  verify(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.verifyQuota(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 废除 */
  loss(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.lossQuota(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.removeQuota(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '借支额度',
        tempUrl: '/jz/quota/import_tpl',
        fileName: '借支额度申请模板',
        url: '/jz/quota/import'
      }, { size: 'sm' }).subscribe(() => this.reload());
  }
}
