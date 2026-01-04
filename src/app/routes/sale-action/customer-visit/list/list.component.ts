import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { VisitService } from '../../../../service/visit.service';
import { BasisCustomerVisitEditComponent } from '../edit/edit.component';
import { isEmpty, cloneDeep } from 'lodash';


@Component({
  selector: 'app-basis-customer-visit-list',
  templateUrl: './list.component.html',
})
export class BasisCustomerVisitComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/customer_visit/pc/select';
  exportUrl: string = '/sales_behavior/customer_visit/pc/export';

  searchSchema: SFSchema = {
    properties: {
      customer_type: {
        type: 'string',
        title: '客户类型',
        enum: this.cacheService.getNone('ddl')['CUSTOMER_VISIT_CUSTOMER_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择客户类型',
        },
      },
      visit_type: {
        type: 'string',
        title: '拜访形式',
        enum: this.cacheService.getNone('ddl')['CUSTOMER_VISIT_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择拜访形式',
        },
      },
      customer_name: {
        type: 'string',
        title: '客户姓名',
        ui: {
          placeholder: '输入医院等级',
        },
      },
      creator_name: {
        type: 'string',
        title: '拜访人',
        ui: {
          placehoolder: '请输入拜访人',
        },
      },
      goods_name: {
        type: 'string',
        title: '拜访产品',
        ui: {
          placeholder: '请输入拜访产品',
        },
      },
      is_return: {
        type: 'string',
        title: '是否回访',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否回访',
        },
      },
      visit_content: {
        type: 'string',
        title: '拜访内容',
        ui: {
          placeholder: '请输入拜访内容',
        },
      },
      visit_time_from: {
        type: 'string',
        title: '拜访时段',
        ui: {
          widget: 'date',
          end: 'visit_time_end',
          format: 'YYYY-MM-DD',
        }
      },
      visit_time_end: {
        type: 'string',
        title: '拜访时段',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '客户类型', index: 'customer_type_txt' },
    { title: '客户姓名', index: 'customer_name' },
    { title: '拜访形式', index: 'visit_type_txt' },
    { title: '拜访产品', index: 'goods', render: 'goods' },
    {
      title: '拜访时间', index: 'visit_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm',
      format: (item) => {
        return item.visit_time ? item.visit_time : item.intended_visit_time;
      }
    },
    { title: '是否回访', index: 'is_return_txt' },
    { title: '回访时间', index: 'return_visit_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '拜访内容', index: 'visit_content', render: 'visit_content' },
    { title: '记录位置', index: 'visit_address' },
    { title: '拜访人', index: 'creator.name', render: 'creator', filter: { type: 'keyword', key: 'creator_name' } },
    { title: '部门', index: 'creator.dept.name' },
    { title: '拜访状态', render: 'visit_status' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal
              .createStatic(BasisCustomerVisitEditComponent, { record }, { size: 800 })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          text: '删除',
          iif: (item) => item._auth.delete,
          pop: {
            title: '确定要删除吗？',
          },
          click: (record) => {
            this._visitService.customerVisitRemove([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public _visitService: VisitService,) {
    super(_injector);
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params);
      });
    }
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._visitService.customerVisitRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
