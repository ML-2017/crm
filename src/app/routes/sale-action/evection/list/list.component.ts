import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisEvectionEditComponent } from '../edit/edit.component';
import { EvectionService } from '../../../../service/evection.service';

@Component({
  selector: 'app-basis-evection-list',
  templateUrl: './list.component.html',
})
export class BasisEvectionComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/evection_plan/pc/select';

  searchSchema: SFSchema = {
    properties: {
      keyword: {
        type: 'string',
        title: '计划名称',
        ui: {
          placeholder: '请输入计划名称',
        },
      },
      target_customer: {
        type: 'string',
        title: '目标客户',
        ui: {
          placeholder: '请目标客户',
        },
      },
      creator: {
        type: 'string',
        title: '申请人',
        ui: {
          placeholder: '输入申请人',
        },
      },
      oa_plan_no: {
        type: 'string',
        title: 'OA申请单号',
        ui: {
          placeholder: '请输入OA申请单号',
        },
      },
      oa_summarize_no: {
        type: 'string',
        title: 'OA总结单号',
        ui: {
          placeholder: '请输入OA总结单号',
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
      oa_audit_status: {
        type: 'string',
        title: 'OA审批状态',
        enum: this.cacheService.getNone('ddl')['EVECTION_AUDIT_STATUS'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择OA审批状态',
        },
      },
      oa_summarize_audit_status: {
        type: 'string',
        title: '总结状态',
        enum: this.cacheService.getNone('ddl')['EVECTION_PLAN_OA_SUMMARIZE_AUDIT_STATUS'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择总结状态',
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
        this.router.navigate(['/sale-action/evection-plan', record.id], {
          queryParams: this.exportParams,
        });
      },
    },
    { title: '计划名称', index: 'plan_name' },
    { title: '出差类型', index: 'visit_type_txt' },
    { title: '交通方式', index: 'visit_means_txt' },
    { title: '是否按同程票价报销', index: 'is_self_drive_reimburse_txt' },
    { title: '承包人结算扣除', index: 'is_contractor_settle_deduct_txt' },
    { title: '出差开始时间', index: 'start_date', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '出差结束时间', index: 'end_date', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '拜访客户数', index: 'customer_visit_count' },
    { title: '拜访医院数', index: 'hospital_visit_count' },
    { title: '拜访商业数', index: 'delivery_company_visit_count' },
    { title: '拜访终端数', index: 'drugstore_visit_count' },
    { title: '非拜访数', index: 'unvisit_matter_visit_count' },
    { title: '申请人', index: 'creator.name', render: 'creator' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '申请时间', index: 'created_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    {
      title: 'OA审批状态',
      index: 'oa_plan_audit_status',
      type: 'badge',
      badge: {
        1: { text: '未提交', color: 'default' },
        2: { text: '已提交待审批', color: 'warning' },
        3: { text: '审批中', color: 'processing' },
        4: { text: '审批完成', color: 'success' },
      },
    },
    { title: 'OA申请单号', index: 'oa_plan_no' },
    { title: '总结状态', index: 'oa_summarize_audit_status_txt' },
    { title: 'OA总结单号', index: 'oa_summarize_no' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit && item.oa_plan_audit_status === 1,
          click: record => {
            this.modal
              .create(BasisEvectionEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    public evectionService: EvectionService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        BasisEvectionEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this.evectionService.remove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
