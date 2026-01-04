import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ObtainService } from '../../../../service/obtain.service';
import { filterSysCompany } from '../../../../utils/utils';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { ObtainInterestFreeEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-obtain-interest-free-list',
  templateUrl: './list.component.html',
})
export class ObtainInterestFreeListComponent extends TableBasis implements OnInit {
  url: string = '/jz/interest-free/list';
  exportUrl: string = '/jz/interest-free/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      if_month: {
        type: 'string',
        title: '月度',
        ui: {
          widget: 'date',
          mode: 'month',
          placeholder: '月度',
          format: 'YYYY-MM',
        },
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
      delivery_company_id: {
        type: 'string',
        title: '配送公司ID',
        placeholder: '请输入配送公司ID',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        placeholder: '请输入配送公司',
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '月度', index: 'if_month', type: 'date', dateFormat: 'YYYY-MM', },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '部门', index: 'dept.name', render: 'dept' },
    { title: '配送公司', index: 'company.name', render: 'delivery_company' },
    { title: '免息额度(元)', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'remarks', render: 'remarks' },
    { title: '更新人', index: 'update.name', render: 'updater' },
    { title: '更新时间', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(ObtainInterestFreeEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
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

  add(): void {
    this.modal
      .createStatic(ObtainInterestFreeEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }
  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '免息额度录入',
        fileName: '免息额度导入模板',
        url: '/jz/interest-free/import',
        tempUrl: '/jz/interest-free/import_tpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '免息额度导入成功',
          failTitle: '免息额度导入失败',
          downloadTitle: '失败免息额度信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.removeInterestFree(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
