import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { CustomerMigrateMoveSingle } from '../../../../interface/from.interface';
import { customerConfig } from '../../../../selects/customer.select';

@Component({
  selector: 'app-customer-migrate-edit',
  templateUrl: './edit.component.html',
})
export class CustomerMigrateEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      from_user_id: { type: 'string', title: '原始用户' },
      customer_ids: { type: 'string', title: '客户' },
      to_user_id: { type: 'string', title: '目标用户' },
    },
    required: ['customer_ids', 'from_user_id', 'to_user_id'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $customer_ids: {
      widget: 'select-modal',
      config: customerConfig({
        attr: 'customer',
        columns: [
          {
            type: 'checkbox',
            title: 'ID',
            index: 'id',
          },
          {
            title: '开户人名',
            index: 'name',
            icon: {
              iconName: 'idcard',
              isShow: item => item.formal == 1,
            },
          },
          {
            title: '业务城市',
            index: 'city_name',
          },
          {
            title: '公司省份',
            index: 'province_name',
          }
        ]
      }),
      visibleIf: {
        from_user_id: (value: any) => {
          return value != null && value != '' && !Array.isArray(value);
        }
      }
    },
    $from_user_id: {
      widget: 'select-modal',
      placeholder: '请选择原用户',
      config: <selectModal>{
        url: '/user/list',
        searchParam: 'keyword',
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
      },
      change: (item) => {
        if (item[0]) {
          this.ui.$customer_ids.config.url = `/customer/select?user_id=${item[0].id}`;
        }
      }
    },
    $to_user_id: {
      widget: 'select-modal',
      placeholder: '请选择目标用户',
      config: <selectModal>{
        url: '/user/list',
        searchParam: 'keyword',
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '名称',
            index: 'name',
          },
          {
            title: '部门',
            index: 'dept_name',
          },
          {
            title: '职位',
            index: 'position',
          }
        ],
      }
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _customerMangement: CustomerManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._customerMangement.migrateView(this.record.id).subscribe(res => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: CustomerMigrateMoveSingle) {
    if (this.record.id > 0) {

    } else {
      this._customerMangement.migrateMoveSingle(value).subscribe((res) => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close() {
    this.nzmodal.destroy();
  }
}
