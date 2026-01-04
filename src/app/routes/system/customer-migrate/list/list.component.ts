import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { CustomerMigrateEditComponent } from '../edit/edit.component';
import { CustomerMigrateRegionTransferComponent } from '../region-transfer/region-transfer.component';
import { CustomerMigrateAllTransferComponent } from '../all-transfer/all-transfer.component';
import { CustomerManagementService } from '../../../../service/customer-management.service';

@Component({
  selector: 'app-customer-migrate-list',
  templateUrl: './list.component.html',
})
export class CustomerMigrateListComponent extends TableBasis implements OnInit {
  url: string = '/customer/migrate/list';
  searchSchema: SFSchema = {
    properties: {
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: {
          placeholder: '请输入客户ID',
        }
      },
      from_user_id: {
        type: 'string',
        title: '原始用户',
        ui: {
          placeholder: '请输入原始用户',
        }
      },
      is_rollback: {
        type: 'string',
        title: '可否回滚',
        enum: [
          {label: '可回滚', value: 0},
          {label: '不可回滚', value: 1},
        ],
        ui: {
          placeholder: '请选择是否可回滚',
          widget: 'select',
          allowClear: true,
        }
      },
      to_user_id: {
        type: 'string',
        title: '目标用户',
        ui: {
          placeholder: '请输入目标用户',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox'},
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '客户', render: 'customer' },
    { title: '省份', index: 'customer.province_name' },
    { title: '城市', index: 'customer.city_name' },
    { title: '原始用户', render: 'from_user' },
    { title: '目标用户', render: 'to_user' },
    { title: '可否回滚', index: 'is_rollback', type: 'yn', yn: {truth: 0}, 
      filter: {
        menus: [
          {text: '可回滚', value: 0},
          {text: '不可回滚', value: 1},
        ],
        multiple: false,
      }
    },
    { title: '操作日期', sort: true, type:'date', index: 'created_at' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        { 
          text: '回滚转移',  
          iif: (item) => item.is_rollback != 1,
          iifBehavior: 'disabled',
          pop: {
            title: '确认回滚吗?'
          },
          click: (record) => {
            this._customerManagement.migrateMoveRollback([record.id]).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _customerManagement: CustomerManagementService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 单客户转移 */
  oneTransfer(): void {
    this.modal
      .createStatic(CustomerMigrateEditComponent, { i: { id: 0}, record: {title: '单客户转移'} }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 区域客户转移 */
  regionTransfer(): void {
    this.modal
      .createStatic(CustomerMigrateRegionTransferComponent, { i: { id: 0}, record: {title: '区域客户转移'} }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 全客户转移 */
  allTransfer(): void {
    this.modal
    .createStatic(CustomerMigrateAllTransferComponent, { i: { id: 0}, record: {title: '全客户转移'} }, {size: 'md'})
    .subscribe(() => this.st.reload());
  }

  /** 批量回滚转移 */
  rollback(): void {
    let ids: number[] = this.getRowCheckIds();
    this._customerManagement.migrateMoveRollback(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
