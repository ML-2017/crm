import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisDeptGoodsEditComponent } from '../edit/edit.component';
import { GoodsService } from '../../../../service/goods.service';

@Component({
  selector: 'app-basis-goods-dept-list',
  templateUrl: './list.component.html',
})
export class BasisDeptGoodsListComponent extends TableBasis implements OnInit {
  url: string = '/goods/dept/list';
  deptsData = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号'
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '名称', index: 'name' },
    { title: '部门名称', index: 'depts', render: 'depts' },
    {
      title: '操作',
      acl: {
        ability: ['deptgoods.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          component: BasisDeptGoodsEditComponent,
          click: (record) => {
            this.modal.create(BasisDeptGoodsEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _goodsService: GoodsService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.deptsData[0].disableCheckbox = true;
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(BasisDeptGoodsEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._goodsService.removeDept(ids).subscribe((res) => {
      this.reload();
    });
  }
  /**获取选中的部门*/
  getDeptKeys(data) {
    return data.map(m => m.id)
  }
}
