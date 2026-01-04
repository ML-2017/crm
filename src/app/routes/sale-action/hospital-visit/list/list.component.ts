import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { VisitService } from '../../../../service/visit.service';
import { BasisHospitalVisitEditComponent } from '../edit/edit.component';
import { isEmpty, cloneDeep } from 'lodash';
@Component({
  selector: 'app-basis-hospital-visit-list',
  templateUrl: './list.component.html',
})
export class BasisHospitalVisitComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_visit/pc/select';
  exportUrl: string = '/sales_behavior/hospital_visit/pc/export';

  searchSchema: SFSchema = {
    properties: {
      hospital_name: {
        type: 'string',
        title: '医院名称',
        ui: {
          placeholder: '请输入医院名称',
        },
      },
      dept_name: {
        type: 'string',
        title: '科室名称',
        ui: {
          placeholder: '请输入科室名称',
        },
      },
      doctor_name: {
        type: 'string',
        title: '医生姓名',
        ui: {
          placeholder: '请输入医生姓名',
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
        title: '交流产品',
        ui: {
          placeholder: '请选择交流产品',
        },
      },
      visit_purpose: {
        type: 'string',
        title: '拜访目的',
        enum: this.cacheService.getNone('ddl')['HOSPITAL_VISIT_PURPOSE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择拜访目的',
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
    { title: 'ID', sort: { default: 'descend' }, index: 'id', render: 'id', width: '60px', fixed: 'left' },
    { title: '医院名称', index: 'hospital_name', render: 'hospital_name' },
    { title: '医生', render: 'doctor' },
    { title: '协访客户', index: 'customer_name' },
    { title: '交流产品', index: 'goods', render: 'goods' },
    { title: '拜访目的', index: 'visit_purpose_txt' },
    {
      title: '拜访时间', index: 'visit_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm',
      format: (item) => {
        return item.visit_time ? item.visit_time : item.intended_visit_time;
      }
    },
    { title: '拜访内容', index: 'visit_content', render: 'visit_content' },
    { title: '记录位置', index: 'visit_address', render: 'visit_address' },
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
              .createStatic(BasisHospitalVisitEditComponent, { record }, { size: 800 })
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
            this._visitService.hospitalVisitRemove([record.id]).subscribe(res => {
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
    public _visitService: VisitService) {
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
    this._visitService.hospitalVisitRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
