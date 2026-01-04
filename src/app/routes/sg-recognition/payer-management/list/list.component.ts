import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { payerManagementEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
@Component({
  selector: 'app-payer-management-list',
  templateUrl: './list.component.html',
})
export class payerManagementListComponent extends TableBasis implements OnInit {
  url: string = '/sg/payer/list';

  searchSchema: SFSchema = {
    properties: {}
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司', index: 'sys_company.name', filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '打款人', index: 'name' },
    { title: 'NCC项目单元', index: 'project_unit.id', render: 'project_unit' },
    {
      title: '状态', index: 'status', render: 'status', filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '正常', value: '1', checked: true },
          { text: '禁用', value: '0' },
        ]
      }
    },
    { title: '备注', index: 'remark' },
    { title: '创建人', index: 'update.name', render: 'updater' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
    {
      title: '操作',
      width: '80px',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(payerManagementEditComponent, { record, i: { id: 0 } }, { size: 'md' }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public _sgRecognitionService: SgRecognitionService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 批量关联项目单元 */
  batchRelevance(): void {

  }

  add(): void {
    this.modal
      .createStatic(payerManagementEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  changeStatus(row): void {
    row.loading = true;
    this._sgRecognitionService.switchPayer(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.removePayer(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
