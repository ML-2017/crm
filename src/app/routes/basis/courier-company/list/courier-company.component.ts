import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { chunks } from '../../../../utils/utils-function';
import { TableBasis } from '../../../table-basis';
import { BasisCourierCompanyEditComponent } from '../edit/edit.component';
import { CourierService } from '../../../../service/courier.service';

@Component({
  selector: 'app-basis-courier-company',
  templateUrl: './courier-company.component.html',
})
export class BasisCourierCompanyComponent extends TableBasis implements OnInit {
  url: string = `/express/company/list`;
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入名称查询',
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: '#', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '类型', index: 'type_text' },
    { title: '名称', index: 'name' },
    { title: '简称', index: 'short_name' },
    { title: '负责人', index: 'contact_name' },
    { title: '联系电话', index: 'contact_phone' },
    { title: '适用部门', index: 'dept', render: 'depts' },
    { title: '适用城市', index: 'city', render: 'citys' },
    { title: '适用省份', index: 'province', render: 'provinces' },
    {
      title: '默认物流', index: 'default_logistics',
      type: 'tag',
      tag: {
        0: { text: '否', color: 'red' },
        1: { text: '是', color: 'green' },
      },
    },
    { title: '送货上门起发量（件）', index: 'delivery_min_quantity' },
    {
      title: '状态', index: 'status',
      type: 'tag',
      tag: {
        0: { text: '禁用', color: 'red' },
        1: { text: '正常', color: 'green' },
      },
    },
    { title: '更新人', index: 'updater', render: 'updater' },
    { title: '更新时间', sort: true, index: 'updated_at' },
    {
      title: '操作',
      acl: {
        ability: ['courier_company.edit']
      },
      width: 40,
      fixed: 'right',
      buttons: [
        {

          text: '编辑',
          click: (record) => {
            this.modal.create(BasisCourierCompanyEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _courierService: CourierService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add() {
    this.modal
      .createStatic(BasisCourierCompanyEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 批量修改状态
   * @param {number} status
   */
  statusChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._courierService.expressBatchUpdateStatus(ids, status).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._courierService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 响应数据预处理钩子
   * @param {STData} 表格数据
   * @returns {STData}
   */
  resprocessCallback(data: STData[]): STData[] {
    return data.map((row) => {
      if (Array.isArray(row.depts)) {
        row.depts = chunks(row.depts, 2);
      }
      if (Array.isArray(row.provinces)) {
        row.provinces = chunks(row.provinces, 5);
      }
      if (Array.isArray(row.cities)) {
        row.cities = chunks(row.cities, 3);
      }
      return row;
    });
  };
}
