import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { SaleActionService } from '../../../../service/sale-action.service';
import { isEmpty, cloneDeep } from 'lodash';

@Component({
  selector: 'app-sale-action-business-visit-list',
  templateUrl: './list.component.html',
})
export class SaleActionBusinessVisitListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/delivery_company_visit/pc/select';
  exportUrl: string = '/sales_behavior/delivery_company_visit/pc/export';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  searchSchema: SFSchema = {
    properties: {
      delivery_company_name: {
        type: 'string',
        title: '商业公司名称',
        ui: {
          placeholder: '请输入商业公司名称',
        },
      },
      manager_name: {
        type: 'string',
        title: '拜访人',
        ui: {
          placeholder: '请输入拜访人',
        },
      },
      visit_status: {
        type: 'string',
        title: '拜访状态',
        enum: [
          { label: '待拜访', value: 0 },
          { label: '已拜访', value: 1 },
        ],
        ui: {
          placeholder: '请选择拜访状态',
          widget: 'select',
          allowClear: true,
        },
      },
      visit_content: {
        type: 'string',
        title: '拜访内容',
        ui: {
          placeholder: '请输入拜访内容',
        },
      },
      visit_begin_time: {
        type: 'string',
        title: '实际拜访时段',
        ui: { widget: 'date', end: 'visit_end_time', format: 'YYYY-MM-DD' },
      },
      visit_end_time: {
        type: 'string',
        title: '实际拜访时段',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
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
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      fixed: 'left',
    },
    {
      title: '商业公司名称',
      index: 'delivery_company',
      render: 'delivery_company',
    },
    { title: '拜访内容', index: 'visit_content', render: 'visit_content' },
    { title: '下一步计划', index: 'next_plan', render: 'next_plan' },
    { title: '现场照片', index: 'attach_files', render: 'attach_files' },
    { title: '计划拜访时间', index: 'intended_visit_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '实际拜访时间', index: 'visit_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '记录位置', index: 'visit_address' },
    {
      title: '拜访人',
      index: 'creator',
      render: 'creator'
    },
    {
      title: '部门',
      index: 'dept_name',
    },
    { title: '拜访状态', render: 'visit_status' },
  ];

  constructor(private _injector: Injector,
    private _saleActionService: SaleActionService,) {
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
    this._saleActionService.removeDeliveryCompanyVisit(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }
  /**
 * 查看协议附件
 * @param {any[]} files 附件列表
 */
  viewAttach(files: any[], i): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
  }

}
