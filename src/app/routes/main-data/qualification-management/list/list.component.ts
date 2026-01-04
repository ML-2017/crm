import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { MainDataService } from '../../../../service/main-data.service';
import { TableBasis } from '../../../table-basis';
import { QualificationManagementEditComponent } from '../edit/edit.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-qualification-management-list',
  templateUrl: './list.component.html',
  styleUrls: ['../qualification-management.less'],
})
export class MainDataQualificationManagementComponent extends TableBasis
  implements OnInit {
  url: string = '/promoter_cmaf/list?is_auth=true';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入资质认定ID' },
      },
      name: {
        type: 'string',
        title: '开户人',
        ui: { placeholder: '请输入开户人' },
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' },
      },
      promoter_company: {
        type: 'string',
        title: '推广公司全称',
        ui: { placeholder: '请输入推广公司全称' },
      },
      legal_person: {
        type: 'string',
        title: '法人代表姓名',
        ui: { placeholder: '请输入法人代表姓名' },
      },
      province_id: {
        type: 'string',
        title: '省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择',
          allowClear: true,
        },
      },
      reg_date_start: {
        type: 'string',
        title: '登记日期起',
        ui: {
          widget: 'date',
          end: 'reg_date_end',
          format: 'YYYY-MM-DD',
        },
      },
      reg_date_end: {
        type: 'string',
        title: '登记日期止',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      app_date_start: {
        type: 'string',
        title: '审批日期起',
        ui: {
          widget: 'date',
          end: 'app_date_end',
          format: 'YYYY-MM-DD',
        },
      },
      app_date_end: {
        type: 'string',
        title: '审批日期止',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      establish_date_start: {
        type: 'string',
        title: '成立日期起',
        ui: {
          widget: 'date',
          end: 'establish_date_end',
          format: 'YYYY-MM-DD',
        },
      },
      establish_date_end: {
        type: 'string',
        title: '成立日期止',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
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
          defaultExpandAll: false,
          defaultExpandedKeys: [1, 27, 38, 56, 99, 172, 304],
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      remarks: {
        type: 'string',
        title: '备注',
        ui: { placeholder: '请输入备注' },
      },
    },
  };

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      width: '60px',
    },
    { title: '所属部门', index: 'dept.name' },
    { title: '登记日期', sort: true, index: 'reg_date' },
    { title: '审批日期', sort: true, index: 'app_date' },
    { title: '省份', index: 'province.name' },
    { title: '开户人', index: 'name', width: '100px' },
    { title: '推广人', index: 'promoter_name' },
    { title: '推广人电话', index: 'promoter_phone' },
    { title: '推广公司全称', index: 'promoter_company' },
    { title: '成立日期', index: 'establish_date' },
    { title: '法人代表姓名', index: 'legal_person' },
    { title: '法人微信', index: 'wechat' },
    { title: '法人电话', index: 'company_tel' },
    {
      title: '状态', index: 'status', render: 'status', filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '正常', value: '1' },
          { text: '停用', value: '0' },
        ]
      }
    },
    { title: '备注', index: 'remarks', render: 'remarks' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          acl: {
            ability: ['promoterCmaf.edit'],
          },
          text: '编辑',
          click: record => {
            this.modal
              .create(
                QualificationManagementEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _mainDataService: MainDataService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  resprocessCallback(data: STData[]): STData[] {
    return data.map((v: STData) => {
      v.disabled = !v.status;
      return v;
    });
  }

  // 新增
  add(): void {
    this.modal
      .createStatic(
        QualificationManagementEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  changeCategory(status: boolean, data: any[], idx: number): void {
    data.map(v => (v['value'] = false));
    data[idx].value = true;
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._mainDataService.deletePromoterCmaf(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(
        ImportFileComponent,
        {
          title: '资质认定',
          tempUrl: '/promoter_cmaf/downloadTpl',
          fileName: '资质认定模板',
          url: '/promoter_cmaf/import',
          showResult: true,
          resultParams: {
            successTitle: '备案成功',
            failTitle: '备案失败',
            downloadTitle: '失败资质认定',
            url: '/promoter_cmaf/export/',
          },
        },
        { size: 'sm' },
      )
      .subscribe(() => this.reload());
  }

  statusChange(status, row): void {
    row.status = Number(status)
    row.loading = true;
    this._mainDataService.editPromoterCmaf(row.id, row).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
}
