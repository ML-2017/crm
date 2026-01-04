import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { CustomerMigrateMoveAll } from '../../../../interface/from.interface';

@Component({
  selector: 'app-customer-migrate-all-transfer',
  templateUrl: './all-transfer.component.html',
})
export class CustomerMigrateAllTransferComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  schema: SFSchema = {
    properties: {
      from_user_id: { type: 'string', title: '原始用户' },
      to_user_id: { type: 'string', title: '目标用户' },
    },
    required: ['from_user_id', 'to_user_id'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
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

  save(value: CustomerMigrateMoveAll) {
    if (this.record.id > 0) {

    } else {
      this._customerMangement.migrateMoveAll(value).subscribe((res) => {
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
