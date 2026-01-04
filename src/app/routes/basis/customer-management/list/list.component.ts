import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { TableBasis } from '../../../table-basis';
import { BasisCustomerManagementEditComponent } from '../edit/edit.component';
import { CustomerForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-customer-management-list',
  templateUrl: './list.component.html',
  styleUrls: ['../customer-management.less'],
})
export class BasisCustomerManagementListComponent extends TableBasis implements OnInit {
  url: string = '/customer/list';

  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' }
      },
      province_id: {
        type: 'string',
        title: '业务省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择',
          allowClear: true,
        }
      },
      formal: {
        type: 'string',
        title: '是否转正',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择是否转正客户',
          allowClear: true,
        },
      },
      favor: {
        type: 'string',
        title: '我的客户',
        enum: [{ label: '我的客户', value: 1 }, { label: '所有客户', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择',
          allowClear: true,
        }
      },
      status: {
        type: 'string',
        title: '客户状态',
        enum: [{ label: '正常', value: 1 }, { label: '禁用', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择客户状态',
          allowClear: true,
        }
      }
    }
  };

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      type: 'link',
      width: '60px',
      fixed: 'left',
      click: (record: STData) => {
        this.router.navigate(['/basis/customer-management', record.id], { queryParams: this.exportParams });
      }
    },
    { title: '客户名称', index: 'name', width: '100px' },
    { title: '已转正', index: 'formal', type: 'yn' },
    {
      title: '我的',
      render: 'favor',
      index: 'favor',
      filter: {
        menus: [
          { text: '我的客户', value: 1 },
          { text: '所有客户', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '业务省份', index: 'province_name' },
    { title: '业务城市', index: 'city_name' },
    { title: '公司省份', index: 'reg_province_name' },
    {
      title: '状态',
      index: 'status',
      render: 'status',
      filter: {
        menus: [{ text: '正常', value: 1 }, { text: '禁用', value: 0 }],
        multiple: false,
      },
    },
    { title: '更新人', index: 'updater.name', render: 'updater' },
    { title: '创建时间', sort: true, index: 'created_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['customer.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisCustomerManagementEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _customerService: CustomerManagementService,
    private _injector: Injector) {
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
      .createStatic(BasisCustomerManagementEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  changeCategory(status: boolean, data: any[], idx: number): void {
    data.map(v => v['value'] = false);
    data[idx].value = true;
  }

  /**
   * 地区选择
   */
  regionChanges(): void {

  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._customerService.removed(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 加入
   * @param {number} id
   */
  favor(id?: number) {
    const ids: number[] = id ? [id] : this.getRowCheckIds();
    this._customerService.custormeFavor(ids).subscribe((res) => {
      this.reload();
    });
  }

  /**
   * 状态回调
   * @param {boolean} value
   * @param {any} row
   */
  statusChange(value: boolean, row: any): void {
    row.loading = true;
    let params: any = {
      status: Number(value),
    };
    this._customerService.update(row.id, params).subscribe((res) => {
      row.loading = false;
      if (res.code === 0) {
        row.status = false;
      }
    });
  }
}
