import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisDrugStoreEditComponent } from '../edit/edit.component';
import { DrugStoreService } from '../../../../service/drug-store.service';

@Component({
  selector: 'app-basis-drug-store-list',
  templateUrl: './list.component.html',
})
export class BasisDrugStoreListComponent extends TableBasis implements OnInit {
  url: string = '/drugstore/list';
  searchRecallKey: string = 'drug';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入药店ID',
        }
      },
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入药店名称',
        }
      },
      level: {
        type: 'string',
        title: '药店等级',
        enum: this.cacheService.getNone('ddl')['DRUGSTORE.LEVEL'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择药店等级',
        }
      },
      'region[]': {
        type: 'number',
        title: '省市区',
        enum: this.cacheService.getNone('district'),
        ui: {
          placeholder: '请选择省市区',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', render: 'id', width: '60px', fixed: 'left' },
    { title: '药店名称', index: 'name' },
    { title: '省/市/县', render: 'region' },
    { title: '地址', index: 'address' },
    { title: '录入人', index: 'creator.name', render: 'creator' },
    { title: '备注', index: 'memo' },
    { title: '录入时间', index: 'created_at' },
    {
      title: '状态',
      index: 'status',
      type: 'tag',
      filter: {
        menus: [
          { text: '启用', value: 1 },
          { text: '临时', value: 0 },
        ],
        multiple: false,
      },
      tag: {
        1: { text: '启用', color: 'green' },
        0: { text: '临时', color: 'red' },
      }
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['drug_store.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisDrugStoreEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        }]
    }
  ];

  constructor(
    private _drugStoreService: DrugStoreService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {}

  /**
   * 新增药店
   */
  add() {
    this.modal
      .createStatic(BasisDrugStoreEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 查看
   * @param {any} item
   */
  view(item): void {
    this.router.navigate(['/basis/drug-store', item.id], {queryParams: this.exportParams});
  }

  /**
   * 批量删除
   */
  remove(): void {
    const ids = this.selectedRows.map(v => v.id);
    this._drugStoreService.remove(ids).subscribe((res) => {
      this.reload();
    });
  }
}
