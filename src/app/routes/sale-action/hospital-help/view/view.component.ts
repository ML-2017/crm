import { Component, OnInit, Injector } from '@angular/core';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { HospitalService } from '../../../../service/hospital.service';
import { ModalHelper } from '@delon/theme';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd';
import { SaleActionHospitalHelpEditComponent } from '../edit/edit.component';
import { SaleActionHospitalHelpHelpdefenseSummarizeComponent } from '../helpdefense-summarize/edit.component';
import { SaleActionHospitalHelpAddMaterialComponent } from '../addMaterial/addMaterial.component';

@Component({
  selector: 'app-sale-action-hospital-help-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class SaleActionHospitalHelpViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  isReplenishmaterial = false
  /** 领料信息 */
  applyMaterialData: any[] = [];
  /** 补领料信息 */
  summaryMaterialData: any[] = [];
  /** 当前激活表签 */
  tabSelectedIdx: number = 0;
  basicColumns: SVColumn[] = [
    { title: "协访名称", index: "collaborative_name" },
    { title: "协访人", index: "creator_name", render: 'creator_name' },
    { title: "部门", index: "dept_name" },
    { title: "协访类型", index: "colloborative_type_txt" },
    { title: "产品线", index: "product_line_txt" },
    { title: "费用", index: "fee" },
    { title: "是否领料", index: "is_apply_material", render: 'is_apply_material' },
    { title: "领用原由", index: "apply_material_reason" },
    { title: "是否补领料", index: "is_summary_material", render: 'is_summary_material' },
    { title: "领用原由", index: "summary_material_reason" },
    { title: "核算月份", index: "check_month" },
    { title: "学术专员", index: "academic_specialist_name", render: 'academic_specialist_name' },
    { title: "申请状态", index: "oa_audit_status_txt" },
    { title: "OA流水号", index: "oa_no" },
  ];
  agreementColumns: SVColumn[] = [
    { title: "协访日期", index: "collaborative_date" },
    { title: "省份", index: "province_name" },
    { title: "区域负责人", index: "area_director" },
    { title: "协访目的", index: "collaborative_target", render: 'collaborative_target' },
    { title: "协访医院", index: "hospital_name" },
    { title: "医院等级", index: "hospital_level" },
    {
      title: "科室",
      index: "hospital_department_list",
      render: "hospital_department_list",
    },
    {
      title: "协访产品",
      index: "goods_list",
      render: "goods_list",
    },
    { title: "专家姓名", index: "expert_name" },
    { title: "专家级别", index: "expert_level" },
    { title: "院内职务", index: "inner_job" },
    { title: "社会职务", index: "social_job" },
    { title: "现销量", index: "sale_number" },
  ];
  summarizeColumns: SVColumn[] = [
    {
      title: "已处方科室",
      index: "prescription_department",
      render: "prescription_department",
    },
    {
      title: "已处方医生",
      index: "prescription_doctor",
      render: "prescription_doctor",
    },
    {
      title: "未开发科室",
      index: "undeveloped_department",
      render: "undeveloped_department",
    },
    {
      title: "目标科室",
      index: "target_department",
      render: "target_department",
    },
    { title: "目标科室日门诊人次", index: "day_outpatient_number" },
    {
      title: "目标医生",
      index: "target_doctor",
      render: "target_doctor",
    },
    { title: "目标销量盒/月", index: "target_sale_number" },
    { title: "竞品名称", index: "competitor_name" },
    { title: "竞品销量盒/月", index: "competitor_sale_number" },
    { title: "学术物料名称及数量", index: "material_summarise_number" },
    { title: "后续计划", index: "next_plan", render: 'next_plan' },
  ];
  // 物料信息
  materialColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id' },
    { title: '物料名称', index: 'material.name' },
    { title: '物料编码', index: 'material.ncc.code' },
    { title: '规格', index: 'material.type' },
    { title: '单位', index: 'material.unit' },
    { title: '所在仓库', index: 'storehouse.name' },
    { title: '备注', index: 'material.memo' },
    { title: '需要数量', index: 'material_num' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      iif: () => this.i._auth.edit,
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal
              .create(
                SaleActionHospitalHelpAddMaterialComponent,
                { record, use_type: "1" },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          }
        },
        {
          text: () => `<span class="text-red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (item) => {
            this._hospitalService.deleteHospitalVisitMaterial([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          }
        }
      ],
    },
  ];
  // 补物料信息
  materialSummaryColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id' },
    { title: '物料名称', index: 'material.name' },
    { title: '物料编码', index: 'material.ncc.code' },
    { title: '规格', index: 'material.type' },
    { title: '单位', index: 'material.unit' },
    { title: '所在仓库', index: 'storehouse.name' },
    { title: '备注', index: 'material.memo' },
    { title: '需要数量', index: 'material_num' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.summarise,
          click: (record) => {
            this.modal
              .create(
                SaleActionHospitalHelpAddMaterialComponent,
                { record, use_type: '2' },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          }
        },
        {
          text: () => `<span class="text-red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (item) => {
            this._hospitalService.deleteHospitalVisitMaterial([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          }
        }
      ],
    },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator_id' },
    { title: '姓名', index: 'creator_name' },
    { title: '部门', index: 'dept_name' },
  ];
  constructor(
    private _injector: Injector,
    private _hospitalService: HospitalService,
    private _modal: ModalHelper,
    private _modalService: NzModalService,
    private _message: NzMessageService,

  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(SaleActionHospitalHelpEditComponent, { record: this.i }, { size: 700 })
      .subscribe(boolean => {
        if (boolean) {
          this.initHttpRequest();
        }
      });
  }
  submitOaExamine(): void {
    if (this.i.is_apply_material == 1 && this.i.apply_material_list.length <= 0) {
      this._message.info('此会议需领料，请在会议详情添加领料详情！');
      return
    }
    this._hospitalService.oaAuditHospitalCollaborativeVisit(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }
  summariseHospital(): void {
    this.modal
      .create(SaleActionHospitalHelpHelpdefenseSummarizeComponent, { record: this.i }, { size: 700 })
      .subscribe(() => this.refresh());
  }
  submitOaSummary(): void {
    if (this.i.is_summary_material == 1 && this.i.summary_material_list.length <= 0) {
      this._message.info('此会议需领料，请在会议详情添加领料详情！');
      return
    }
    this._hospitalService.oaSummariseAudit(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }
  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {

  }

  /** 下一条 */
  next(): void {

  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    // 查看
    this.i = await this._hospitalService.getHospitalCollaborativeVisit(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          this.applyMaterialData = res.data.apply_material_list
          this.summaryMaterialData = res.data.summary_material_list
        }, 1);
        return res.data;
      }).catch(error => console.error(error));
  }

  //新增领料 meeting_summary_id
  addMaterial(type): void {
    this.modal
      .create(
        SaleActionHospitalHelpAddMaterialComponent,
        { i: { hospital_collaborative_visit_id: this.record.id, use_type: type }, record: {}, use_type: type },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());

  }
}
