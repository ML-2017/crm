import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BasisCategoryEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';

@Component({
  selector: 'app-basis-category-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class BasisCategoryListComponent extends TableBasis implements OnInit {
  url: string = '/goods/class/list';

  searchSchema: SFSchema = {
    properties: {}
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '名称', index: 'name' },
    {
      title: '剂型', index: 'type_text',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['GOODS_CLASS_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '状态', render: 'status',
      filter: {
        key: 'status',
        menus: [{ text: '正常', value: 1 }, { text: '禁用', value: 0 }],
        multiple: false,
      },
    },
    { title: '备注', index: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', sort: true, type: 'date', index: 'created_at', dateFormat: 'YYYY-MM-DD' },
    { title: '更新日期', sort: true, type: 'date', index: 'updated_at', dateFormat: 'YYYY-MM-DD' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['goods.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisCategoryEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _goods: GoodsService,
    private _injector: Injector,
    public fullSpinService: FullSpinService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BasisCategoryEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }
  changeStatus(value, row): void {
    let params = {
      status: value
    }
    row.loading = true;
    this._goods.changeStatusGoodClassInfo(row.id, params).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._goods.removeGoodClassInfo(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
