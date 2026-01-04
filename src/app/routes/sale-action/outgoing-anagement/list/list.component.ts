import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { SaleActionService } from '../../../../service/sale-action.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { SaleActionOutgoingAnagementEditComponent } from '../edit/edit.component';
import { SaleActionOutgoingAnagementClientEditComponent } from '../client-add/edit.component';
import { SaleActionOutgoingAnagementHospitalEditComponent } from '../hospital-add/edit.component';
import { SaleActionOutgoingAnagementTerminalEditComponent } from '../terminal-add/edit.component';
import { SaleActionOutgoingAnagementbBusinessEditComponent } from '../business-add/edit.component';
import { SaleActionOutgoingAnagementNotVisitEditComponent } from '../not-visit-add/edit.component';

@Component({
  selector: 'app-sale-action-outgoing-anagement',
  templateUrl: './list.component.html',
})
export class SaleActionOutgoingAnagementComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/visit_plan/pc/select';
  exportUrl: string = '/sales_behavior/visit_plan/pc/export';
  searchSchema: SFSchema = {
    properties: {
      plan_name: {
        type: 'string',
        title: '外出计划名称',
        ui: {
          placeholder: '请输入外出计划名称',
        },
      },
      manager_name: {
        type: 'string',
        title: '创建人',
        ui: {
          placeholder: '请输入创建人',
        },
      },
      oa_plan_no: {
        type: 'string',
        title: 'OA申请单号',
        ui: {
          placeholder: '请输入OA申请单号',
        },
      },
      oa_plan_audit_status: {
        type: 'string',
        title: 'OA状态',
        enum: this.cacheService.getNone('ddl')['OA_PLAN_AUDIT_STATUS'],
        ui: {
          placeholder: '请选择OA状态',
          widget: 'select',
          allowClear: true,
        },
      },
      dept_id: {
        title: '部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          allowClear: true,
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        },
      },
      visit_begin_time: {
        type: 'string',
        title: '外出时段',
        ui: { widget: 'date', end: 'visit_end_time', format: 'YYYY-MM-DD' },
      },
      visit_end_time: {
        type: 'string',
        title: '外出时段',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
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
      title: '外出计划名称',
      index: 'plan_name',
    },
    { title: '起点', index: 'out_place_from' },
    {
      title: '目的地',
      index: 'out_place_to',
    },
    { title: '事由', index: 'reason', render: 'reason' },
    { title: '外出开始时间', index: 'start_date', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '外出结束时间', index: 'end_date', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '拜访客户数', index: 'customer_visit_count', render: 'customer_visit_count' },
    { title: '拜访医院数', index: 'hospital_visit_count', render: 'hospital_visit_count' },
    { title: '拜访商业数', index: 'delivery_company_visit_count', render: 'delivery_company_visit_count' },
    { title: '拜访终端数', index: 'drugstore_visit_count', render: 'drugstore_visit_count' },
    { title: '非拜访数', index: 'unvisit_matter_visit_count' },
    { title: 'OA申请单号', index: 'oa_plan_no' },
    { title: 'OA状态', index: 'oa_plan_audit_status_txt' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          iif: item => item._auth.canEdit,
          text: '编辑',
          click: record => {
            this.modal
              .create(SaleActionOutgoingAnagementEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          text: '添加拜访',
          iif: item => item._auth.canEdit,
          children: [
            {
              text: '客户拜访',
              click: record => {
                this.modal
                  .create(SaleActionOutgoingAnagementClientEditComponent, { i: { id: 0 }, record: record }, { size: 'md' })
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '医院拜访',
              click: record => {
                this.modal
                  .create(SaleActionOutgoingAnagementHospitalEditComponent, { i: { id: 0 }, record: record }, { size: 'md' })
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '终端拜访',
              click: record => {
                this.modal
                  .create(SaleActionOutgoingAnagementTerminalEditComponent, { i: { id: 0 }, record: record }, { size: 'md' })
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '商业拜访',
              click: record => {
                this.modal
                  .create(SaleActionOutgoingAnagementbBusinessEditComponent, { i: { id: 0 }, record: record }, { size: 'md' })
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '非拜访事项',
              click: record => {
                this.modal
                  .create(SaleActionOutgoingAnagementNotVisitEditComponent, { i: { id: 0 }, record: record }, { size: 'md' })
                  .subscribe(() => this.reload());
              },
            },
          ],
        },
        {
          iif: (item) => item._auth.canSubmitPlanAudit,
          text: '外出提报OA',
          pop: {
            title: '确认外出提报OA吗?',
          },
          click: (item) => {
            if (this.daysBetween(item.start_date.split(' ')[0], item.end_date.split(' ')[0]) > 3) {
              this.modalService.confirm({
                nzTitle: '<i>系统提示</i>',
                nzContent: '<b>时长超过了3天，是否继续提报？</b>',
                nzOnOk: () => {
                  this._saleActionService.auditVisitPlan(item.id).subscribe((res) => {
                    if (res.code === 0) {
                      this.reload();
                    }
                  });
                }
              });
            } else {
              this._saleActionService.auditVisitPlan(item.id).subscribe((res) => {
                if (res.code === 0) {
                  this.reload();
                }
              });
            }

          },
        }
      ],
    },
  ];

  constructor(private _injector: Injector,
    private _saleActionService: SaleActionService,
    private modalService: NzModalService) {
    super(_injector);
  }

  ngOnInit(): void { }
  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        SaleActionOutgoingAnagementEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._saleActionService.removeVisitPlan(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  goToPage(url: string, type: string, item: any): void {
    const visitTypeMap = {
      customer: 'customer_visit_id_list',
      hospital: 'hospital_visit_id_list',
      delivery_company_visi: 'delivery_company_id_list',
      drugstore_visit: 'drugstore_visit_id_list'
    };

    const params = {
      timestamp: Date.now(),
      ids: item[visitTypeMap[type]] || []
    };

    this.router.navigate([url], { queryParams: params });
  }

  /**
   * 计算两个日期之间的天数差
   * @param date1 第一个日期
   * @param date2 第二个日期
   * @returns 相差的天数
   */
  daysBetween(date1: string | Date, date2: string | Date): number {
    const MS_PER_DAY = 24 * 60 * 60 * 1000; // 每天的毫秒数
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    // 使用UTC时间戳计算,避免夏令时等问题
    const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
    const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());

    return Math.floor(Math.abs(utc2 - utc1) / MS_PER_DAY);
  }
}
