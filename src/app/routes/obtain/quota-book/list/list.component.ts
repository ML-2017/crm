import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ObtainQuotaBookEditComponent } from '../edit/edit.component';
import { ObtainQuotaBookCenterSetComponent } from '../center-set/center-set.component';
import { ObtainQuotaBookBookLogComponent } from '../book-log/book-log.component';
import { ObtainQuotaBookDetailComponent } from '../detail/detail.component';
import { ObtainService } from '../../../../service/obtain.service';
import { filterSysCompany } from '../../../../utils/utils';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { activeQuotaBookForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-obtain-quota-book-list',
  templateUrl: './list.component.html',
})
export class ObtainQuotaBookListComponent extends TableBasis implements OnInit {
  url: string = '/jz/quota-book/list';
  exportUrl: string = '/jz/quota-book/export';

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
      status: {
        type: 'string',
        title: '状态',
        enum: [{ label: '正常', value: 1 }, { label: '禁用', value: 0 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择状态' }
      },
      have_quota_total: {
        type: 'string',
        title: '额度总额',
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择额度总额有无'
        },
      },

    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '借支类别', index: 'type_name' },
    { title: '部门名称', index: 'dept.name', render: 'dept' },
    { title: '配送公司', index: 'company.name', render: 'company' },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    {
      title: '额度总额', index: 'quota_total', render: 'quota_total', filter: {
        key: 'have_quota_total',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      },
      key: 'quota_total', statistical: { type: 'sum', currency: false }
    },
    { title: '额度余额', index: 'quota_usable', render: 'quota_usable', key: 'quota_usable', statistical: { type: 'sum', currency: false } },
    {
      title: '状态', index: 'status_name', render: 'status', filter: {
        key: 'status',
        menus: [
          { text: '正常', value: 1 },
          { text: '禁用', value: 0 },
        ],
        multiple: false,
      },
      key: 'quota_total', statistical: { type: 'sum', currency: false }
    },
    { title: '更新人', index: 'update.name', render: 'updater' },
    { title: '更新时间', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      buttons: [
        {
          text: (item) => `更名记录(${item.quota_book_log_count ? item.quota_book_log_count : 0})`,
          click: (record) => {
            this.modal.create(ObtainQuotaBookBookLogComponent, { record }, { size: 1200 }).subscribe(() => this.reload());
          },
        },
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(ObtainQuotaBookEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '明细',
          click: (record) => {
            this.modal.create(ObtainQuotaBookDetailComponent, { record }, { size: 1400 }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public obtainService: ObtainService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params);
      });
    }
  }
  /**
   * 启用按钮禁用
   * @returns {boolean}
   */
  get isEnable(): boolean {
    return this.selectedRows.length < 1 || this.selectedRows.some(v => v.status == 1);
  }

  /**
   * 禁用按钮禁用
   * @returns {boolean}
   */
  get isForbidden(): boolean {
    return this.selectedRows.length < 1 || this.selectedRows.some(v => v.status == 0);
  }


  /** 中心额度设置 */
  centerSet(): void {
    this.modal
      .createStatic(ObtainQuotaBookCenterSetComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  add(): void {
    this.modal
      .createStatic(ObtainQuotaBookEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  changeStatus(value, row): void {
    row.loading = true;
    this.obtainService.bookSwitch(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.removeQuotaBook(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**重记 */
  reCalculate(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.reCalculateQuotaBook(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**启用 */
  enable(): void {
    const ids: number[] = this.getRowCheckIds();
  }

  /**禁用 */
  forbidden(): void {
    const ids: number[] = this.getRowCheckIds();
  }

  /**启用&禁用 */
  handEnableForbidden(status): void {
    const ids: number[] = this.getRowCheckIds();
    let params: activeQuotaBookForm = {
      ids,
      status: status
    }
    this.obtainService.activeQuotaBookForm(params).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
