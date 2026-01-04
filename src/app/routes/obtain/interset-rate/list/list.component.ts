import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { join } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { ObtainService } from '../../../../service/obtain.service';
import { ObtainIntersetRateEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-obtain-interset-rate-list',
  templateUrl: './list.component.html',
})
export class ObtainIntersetRateListComponent extends TableBasis implements OnInit {
  url: string = `/jz/interest-rate/list`;
  searchSchema: SFSchema = {
    properties: {}
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '借支类别', index: 'type_name' },
    { title: '宽限期(月)', index: 'months' },
    { title: '利率', index: 'rate' },
    { title: '备注', index: 'remark', render: 'remark' },
    {
      title: '操作',
      className: 'text-nowrap',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(ObtainIntersetRateEditComponent, { record }, { size:'md' }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public obtainService: ObtainService) {
    super(_injector);
  }

  /**
   * 部门格式化
   * @param {any[]} depts
   * @returns {string}
   */
  joinDepts(depts: any[]): string {
    return join(depts.map(m => m.dept_name), ', ');
  }

  ngOnInit(): void { }

  add(): void {
    this.modal
      .createStatic(ObtainIntersetRateEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.obtainService.removeIntersetRate(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
