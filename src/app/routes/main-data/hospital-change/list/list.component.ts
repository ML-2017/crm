import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { MainDataService } from '../../../../service/main-data.service';
import { TableBasis } from '../../../table-basis';
import { formatTreeData } from '../../../../utils/utils-function';
import { MainDataHospitalChangetDetailComponent } from '../detail/detail.component';

@Component({
  selector: 'app-main-data-hospital-change-list',
  templateUrl: './list.component.html',
})
export class MainDataHospitalChangeComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_change/hospital_change_list';

  searchSchema: SFSchema = {
    properties: {
      'region[]': {
        type: 'number',
        title: '省市区',
        enum: formatTreeData(this.cacheService.getNone('district'), (item) => {
          return {
            label: item.label,
            value: item.no,
            children: item.children,
            isLeaf: !item.children
          };
        }),
        ui: {
          placeholder: '请选择省市区',
          widget: 'cascader',
          changeOnSelect: true,
          showSearch: true,
          allowClear: true,
        },
      },
      type: {
        type: 'string',
        title: '类型',
        enum: [
          { label: '修改', value: 1 },
          { label: '新增', value: 2 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择类型',
          allowClear: true,
        },
      },
      level_id: {
        type: 'string',
        title: '等级',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
        ui: {
          widget: 'select',
          placeholder: '请选择等级',
          allowClear: true,
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '待审批', value: 0 },
          { label: '通过', value: 1 },
          { label: '驳回', value: 2 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      width: '60px',
    },
    { title: '主数据ID', index: 'hospital_link_id' },
    { title: '医院名称', index: 'hospital_name', render: 'hospital_name' },
    { title: '大类', index: 'type_id_text',
      filter: {
        key: 'type',
        multiple: false,
        menus: [
          { text: '修改', value: 1 },
          { text: '新增', value: 2 },
        ],
      },
    },
    { title: '小类', index: 'category_id_text' },
    { title: '性质', index: 'property_id_text' },
    { title: '等级', index: 'rank_text', render: 'rank',
      filter: {
        key: 'level_id',
        multiple: false,
        menus: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'].map(m => ({text: m.label, value: m.value})),
      },
    },
    { title: '省市县/区', index: 'region', render: 'region' },
    { title: '变更类型', index: 'type_text',
      filter: {
        key: 'type',
        menus: [
          { text: '修改', value: 1 },
          { text: '新增', value: 2 },
        ],
      },
    },
    { title: '申请人', index: 'creator.name', render: 'creator' },
    { title: '申请时间', index: 'updated_at' },
    { title: '审批状态', index: 'status_text',
      filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '待审批', value: 0 },
          { text: '通过', value: 1 },
          { text: '驳回', value: 2 },
        ],
      },
    },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          text: '查看',
          click: (record) => {
            this.modal.createStatic(MainDataHospitalChangetDetailComponent, { record }, { size: 1000 }).subscribe(() => this.reload());
          },
        },
        {
          text: '同意',
          pop: {
            title: '确定同意吗？',
          },
          iif: (record) => record.status == 0,
          click: (record) => {
            this._mainDataService.batchHospitalAgreeCheck([record.id]).subscribe(() => this.reload());
          }
        },
        {
          text: `<span class="text-red">驳回</span>`,
          pop: {
            title: '确定驳回吗？',
          },
          iif: (record) => record.status == 0,
          click: (record) => {
            this._mainDataService.batchHospitalRejectCheck([record.id]).subscribe(() => this.reload());
          }
        }
      ],
    },
  ];

  constructor(
    private _mainDataService: MainDataService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  // 批量同意
  batchAgree(): void {
    const ids = this.selectedRows.map(m => m.id);
    this._mainDataService.batchHospitalAgreeCheck(ids).subscribe(() => this.reload());
  }

  // 批量驳回
  batchReject():void {
    const ids = this.selectedRows.map(m => m.id);
    this._mainDataService.batchHospitalRejectCheck(ids).subscribe(() => this.reload());
  }
}
