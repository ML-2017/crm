import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { MainDataService } from '../../../../service/main-data.service';
import { TableBasis } from '../../../table-basis';
import { formatTreeData } from '../../../../utils/utils-function';
import { MainDataDoctorChangetDetailComponent } from '../detail/detail.component';

@Component({
  selector: 'app-main-data-doctor-change-list',
  templateUrl: './list.component.html',
})
export class MainDataDoctorChangeComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_change/hospital_doctor_change_list';

  searchSchema: SFSchema = {
    properties: {
      hospital_name: {
        type: 'string',
        title: '医院名称',
        ui: {
          placeholder: '请输入医院名称',
        },
      },
      doctor_name: {
        type: 'string',
        title: '医生姓名',
        ui: {
          placeholder: '请输入医生姓名',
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
    { title: '主数据ID', index: 'doctor_link_id' },
    { title: '医生姓名', index: 'doctor_name' },
    { title: '科室', index: 'big_dept', format: (record) => `${record.big_dept}/${record.dept_name}` },
    { title: '医院名称', index: 'hospital.name', render: 'hospital_name' },
    { title: '职称', index: 'position_name_text',
      filter: {
        key: 'position_id',
        multiple: false,
        menus: this.cacheService.getNone('ddl')['DOCTOR_TITLE'].map(m => ({text: m.label, value: m.value})),
      },
    },
    { title: '变更类型', index: 'type_text',
      filter: {
        key: 'type',
        multiple: false,
        menus: [
          { text: '修改', value: 1 },
          { text: '新增', value: 2 },
        ],
      },
    },
    { title: '申请人', index: 'creator.name', render: 'creator' },
    { title: '申请时间', index: 'updated_at' },
    { title: '审批状态', index: 'status', type: 'badge',
      badge: {
        0: { text: '待审批', color: 'default' },
        1: { text: '通过', color: 'success' },
        2: { text: '驳回', color: 'error' },
      },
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
            this.modal.createStatic(MainDataDoctorChangetDetailComponent, { record }, { size: 1000 }).subscribe(() => this.reload());
          },
        },
        {
          text: '同意',
          pop: {
            title: '确定同意吗？',
          },
          iif: (record) => record.status == 0,
          click: (record) => {
            this._mainDataService.batchDoctorAgreeCheck([record.id]).subscribe(() => this.reload());
          }
        },
        {
          text: `<span class="text-red">驳回</span>`,
          pop: {
            title: '确定驳回吗？',
          },
          iif: (record) => record.status == 0,
          click: (record) => {
            this._mainDataService.batchDoctorRejectCheck([record.id]).subscribe(() => this.reload());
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
    this._mainDataService.batchDoctorAgreeCheck(ids).subscribe(() => this.reload());
  }

  // 批量驳回
  batchReject():void {
    const ids = this.selectedRows.map(m => m.id);
    this._mainDataService.batchDoctorRejectCheck(ids).subscribe(() => this.reload());
  }
}
