import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { HospitalService } from '../../../../service/hospital.service';
import { SaleActionHospitalHelpEditComponent } from '../edit/edit.component';
import { SaleActionHospitalHelpHelpdefenseSummarizeComponent } from '../helpdefense-summarize/edit.component';

@Component({
  selector: 'app-sale-action-hospital-help',
  templateUrl: './list.component.html',
})
export class SaleActionHospitalHelpComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/hospital_collaborative_visit/pc/select';
  exportUrl: string = '/sales_behavior/hospital_collaborative_visit/pc/export';
  searchSchema: SFSchema = {
    properties: {
      keyword: {
        type: 'string',
        title: '协访名称',
        ui: {
          placeholder: '请输入协访名称',
        },
      },
      collaborative_type: {
        type: 'string',
        title: '协访类型',
        enum: this.cacheService.getNone('ddl')['COLLABORATIVE_TYPE'],
        ui: {
          placeholder: '请选择协访类型',
          widget: 'select',
          allowClear: true,
        },
      },
      product_line: {
        type: 'string',
        title: '产品线',
        enum: this.cacheService.getNone('ddl')['BRANCHING'],
        ui: {
          placeholder: '请选择产品线',
          widget: 'select',
          allowClear: true,
        },
      },
      manager_name: {
        type: 'string',
        title: '协访人',
        ui: {
          placeholder: '请输入协访人',
        },
      },
      hospital_name: {
        type: 'string',
        title: '协访医院',
        ui: {
          placeholder: '请输入协访医院',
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
      oa_audit_status: {
        type: 'string',
        title: '协访状态',
        enum: this.cacheService.getNone('ddl')['COLLABORATIV_OA_AUDIT_STATUS'],
        ui: {
          placeholder: '请选择协访类状态',
          widget: 'select',
          allowClear: true,
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      width: '60px',
      fixed: 'left',
      type: 'link',
      click: record => {
        this.router.navigate(['/sale-action/hospital-help', record.id], {
          queryParams: this.exportParams,
        });
      },
    },
    {
      title: '协访名称',
      index: 'collaborative_name',
    },
    { title: '协访类型', index: 'colloborative_type_txt' },
    {
      title: '产品线',
      index: 'product_line_txt',
    },
    { title: '费用', index: 'fee' },
    { title: '核算月份', index: 'check_month' },
    { title: '学术专员', index: 'academic_specialist_name', render: 'academic_specialist_name'},
    { title: '协访医院', index: 'hospital_name', render: 'hospital_name' },
    { title: '协访日期', index: 'collaborative_date' },
    { title: '协访人', index: 'creator_name', render: 'creator_name' },
    { title: '部门', index: 'dept_name' },
    { title: '协访状态', index: 'oa_audit_status_txt' },
    { title: 'OA流水号', index: 'oa_no' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(SaleActionHospitalHelpEditComponent, { record }, { size: 700 })
              .subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.audit,
          text: '申请提交OA',
          pop: {
            title: '确认申请提报OA吗?',
          },
          click: (item) => {
            this._hospitalService.oaAuditHospitalCollaborativeVisit(item.id).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
        {
          iif: item => item._auth.conclusion,
          text: '协访总结',
          click: record => {
            this.modal
              .create(SaleActionHospitalHelpHelpdefenseSummarizeComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => item._auth.summarise,
          text: '总结提交OA',
          pop: {
            title: '确认总结提交OA吗?',
          },
          click: (item) => {
            this._hospitalService.oaSummariseAudit(item.id).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        }
      ],
    },
  ];

  constructor(private _injector: Injector,
    private _hospitalService: HospitalService,) {
    super(_injector);
  }

  ngOnInit(): void { }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        SaleActionHospitalHelpEditComponent,
        { i: { id: 0 } },
        { size: 700 },
      )
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._hospitalService.deleteHospitalCollaborativeVisit(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
