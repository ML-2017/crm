import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { SaleActionService } from '../../../../service/sale-action.service';
import { isEmpty, cloneDeep } from 'lodash';
@Component({
  selector: 'app-sale-action-terminal-visit-list',
  templateUrl: './list.component.html',
})
export class SaleActionTerminalVisitListComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/drugstore_visit/pc/select';
  exportUrl: string = '/sales_behavior/drugstore_visit/pc/export';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  searchSchema: SFSchema = {
    properties: {
      terminal_type: {
        type: 'string',
        title: '终端类型',
        enum: this.cacheService.getNone('ddl')['DRUGSTORE_TYPE'],
        ui: {
          placeholder: '请选择终端类型',
          widget: 'select',
          allowClear: true,
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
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
    { title: '拜访终端类型', index: 'terminal_type_txt' },
    {
      title: '终端名称',
      index: 'terminal_name',
      render: 'terminal_name',
    },
    { title: '拜访对象', index: 'visit_record', render: 'visit_record' },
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
    this._saleActionService.removeDrugstoreVisit(ids).subscribe((res) => {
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
  viewAttach(files: any[], i, file: any,): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(img => img.title === file.file_name);
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }
}
