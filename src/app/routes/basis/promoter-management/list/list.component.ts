import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { TableBasis } from '../../../table-basis';
import { BasisPromoterManagementEditComponent } from '../edit/edit.component';
import { BasisPromoterManagementFavorComponent } from '../favor/favor.component';
import { BasisPromoterManagementShareComponent } from '../share/share.component';
import { PromoterFavorForm } from '../../../../interface/from.interface';
import { BasisPromoterManagementPromoterOperationListComponent } from '../promoter-operation-list/promoter-operation-list.component';
import { BasisPromoterManagementPromoterMergeComponent } from '../promoter-merge/promoter-merge.component';
import { BasisPromoterManagementBindCustomerComponent } from '../bind-customer/bind-customer.component';
import { NzModalService } from 'ng-zorro-antd';

@Component({
  selector: 'app-basis-promoter-management-list',
  templateUrl: './list.component.html',
  styleUrls: ['../promoter-management.less'],
})
export class BasisPromoterManagementListComponent extends TableBasis implements OnInit {
  url: string = '/promoter/list?is_need_idcard=1';

  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '姓名',
        ui: { placeholder: '请输入姓名' }
      },
      province_id: {
        type: 'string',
        title: '省份',
        enum: this.cacheService.getNone('province'),
        ui: {
          widget: 'select',
          placeholder: '请选择省份',
          allowClear: true,
        }
      },
      favor: {
        type: 'string',
        title: '我的推广人',
        enum: [{ label: '我的推广人', value: 1 }, { label: '部门推广人', value: 2 }, { label: '所有推广人', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择',
          allowClear: true,
        }
      },
      mobile: {
        type: 'string',
        title: '手机号',
        ui: { placeholder: '请输入手机号' }
      },
      id_card: {
        type: 'string',
        title: '身份证号',
        ui: { placeholder: '请输入身份证号' }
      },
    }
  };

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      width: '60px',
      fixed: 'left',
      render: 'id'
    },
    { title: '姓名', index: 'name', width: '100px' },
    {
      title: '我的',
      render: 'favor',
      index: 'favor',
      filter: {
        menus: [
          { text: '我的推广人', value: 1 },
          { text: '部门推广人', value: 2 },
          { text: '所有推广人', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '省份', index: 'province.name' },
    { title: '手机号', index: 'mobile' },
    { title: '身份证号', index: 'id_card' },
    {
      title: '状态',
      index: 'status_text',
      filter: {
        key: 'status',
        menus: [{ text: '正常', value: 1 }, { text: '禁用', value: 0 }, { text: '锁定', value: 2 }],
        multiple: false,
      },
    },
    { title: '客户', render: 'customers' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建时间', sort: true, index: 'created_at' },
    { title: '修改人', index: 'updater.name', render: 'updater' },
    { title: '修改时间', sort: true, index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisPromoterManagementEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.edit,
          text: (item) => `变更记录(${item.change_num})`,
          click: (record) => {
            this.modal.create(BasisPromoterManagementPromoterOperationListComponent, { record }, { size: 1000 }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.edit,
          text: '共享',
          click: (record) => {
            this.modal.create(BasisPromoterManagementShareComponent, { i: { id: record.id, name: record.name, mobile: record.mobile, id_card: record.id_card } }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.edit,
          text: '绑定客户',
          click: (record) => {

            let bound_customer_ids = record.customers.length > 0 ? record.customers.map(item => item.id) : []
            this.modal.create(BasisPromoterManagementBindCustomerComponent, {
              i: {
                id: record.id, name: record.name,
                bound_customer_ids: bound_customer_ids, customers: record.customers
              }
            }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _promoterService: PromoterManagementService,
    private _injector: Injector,
    private nzModal: NzModalService) {
    super(_injector);
  }

  ngOnInit(): void { }

  // 新增
  add(): void {
    this.modal
      .createStatic(BasisPromoterManagementEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /**
   * 加入
   * @param {PromoterFavorForm} row
   */
  favor(row: STData) {
    if (row.favor === 0) {
      this.modal.create(BasisPromoterManagementFavorComponent, { record: { id: row.id, name: row.name, id_card: row.id_card } }, { size: 'md' }).subscribe(() => this.reload());
    } else {
      this.nzModal.confirm({
        nzTitle: '确认提示',
        nzContent: '确定要将该推广人从我的中移除吗?',
        nzOnOk: () => {
          let params: PromoterFavorForm = {
            id: row.id,
            name: row.name,
            id_card: row.id_card
          };
          this._promoterService.promoterFavor(params).subscribe((res) => {
            this.reload();
          });
        }
      });
    }
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): void {
    this.router.navigate(['/basis/promoter-management', id], { queryParams: this.exportParams });
  }

  /**推广人合并 */
  merge(): void {
    this.modal.create(BasisPromoterManagementPromoterMergeComponent, { record: this.selectedRows }, { size: 1000 }).subscribe(() => this.reload());
  }

  /**
   * 查看客户
   * @param {number} id
   */
  viewCustomer(id: number): void {
    this.router.navigate(['/basis/customer-management', id]);
  }
}
