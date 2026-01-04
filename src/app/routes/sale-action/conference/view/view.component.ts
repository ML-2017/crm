import { Component, OnInit, Injector } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { NzModalService } from 'ng-zorro-antd';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { ConferenceService } from '../../../../service/conference.service';
import { CommonService } from '../../../../service/common.service';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { BasisConferenceEditComponent } from '../edit/edit.component';
import { BasisSummarizeComponent } from '../meetingSummarize/summarize.component';
import { BasisProtocolRecordComponent } from '../protocolRecord/protocol.component';
import { BasisConferenceHandleMeetingComponent } from '../handleMeeting/handleMeeting.component';
import { BasisConferenceAddMaterialComponent } from '../addMaterial/addMaterial.component';
import { MarketingSalereqBatchSelectComponent } from '../../../marketing/salereq/batch-select/batch-select.component';
import { format } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd';

@Component({
  selector: 'app-basis-conference-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class BasisConferenceViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  isReplenishmaterial = false
  /** 领料信息 */
  materialData: any[] = [];
  /** 补领料信息 */
  replenishMaterialData: any[] = [];
  /** 签到信息明细 */
  tableDataSign: any[] = [];
  /** 协访明细 */
  tableDataProtocolRecord: any[] = [];
  /** 会议总结明细 */
  tableDataMeeting: any[] = [];
  /** 当前激活表签 */
  tabSelectedIdx: number = 0;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  styleObj = { ' display ': 'flex', 'align-items': ' center' };

  /** 会议主信息科室会 */
  meetingColumnsMsg1: SVColumn[] = [
    { title: '会议名称', index: 'name' },
    { title: '申请人', index: 'creator.name' },
    { title: '部门', index: 'creator.dept.name' },
    { title: '区域学术人员', index: 'lecturer.name' },
    { title: '实际区域学术人员', index: 'meeting_summary.lecturer.name' },
    {
      title: '办事处主任', index: 'office_director.name',
      iif: (item) => {
        return item.office_director
      }
    },
    { title: '计划开始时间', index: 'meeting_time' },
    { title: '计划会议地点', index: 'meeting_address' },
    {
      title: '实际开始时间',
      index: 'actual_begin_time',
    },
    { title: '实际结束时间', index: 'actual_end_time' },
    { title: '实际会议地点', index: 'actual_meeting_address' },
    { title: '会议类型', index: 'type_text' },
    { title: '会议状态', index: 'status_text' },
    { title: '总结提报状态', index: 'meeting_summary.status_text' },
  ];
  /** 会议主信息代理商会 */
  meetingColumnsMsg2: SVColumn[] = [
    { title: '会议名称', index: 'name' },
    { title: '申请人', index: 'creator.name' },
    { title: '部门', index: 'creator.dept.name' },
    { title: '区域学术人员', index: 'lecturer.name' },
    { title: '实际区域学术人员', index: 'meeting_summary.lecturer.name' },
    {
      title: '办事处主任', index: 'office_director.name',
      iif: (item) => {
        return item.office_director
      }
    },
    { title: '计划开始时间', index: 'meeting_time' },
    { title: '计划会议地点', index: 'meeting_address' },
    {
      title: '实际开始时间',
      index: 'actual_begin_time',
    },
    { title: '实际结束时间', index: 'actual_end_time' },
    { title: '实际会议地点', index: 'actual_meeting_address' },
    { title: '会议类型', index: 'type_text' },
    { title: '会议状态', index: 'status_text' },
    { title: '总结提报状态', index: 'meeting_summary.status_text' },
  ];
  /** 基础信息科室会 */
  basicColumns1: SVColumn[] = [
    { title: '授课人', index: 'teacher_name' },
    { title: '省份', index: 'province.name' },
    { title: '医院名称', index: 'hospital.name' },
    { title: '医院等级', index: 'level_name_text' },
    { title: '科室名称', index: 'hospital_depart.dept_name' },
    { title: '产品名称', index: 'goods.name' },
    { title: '产品入院时间', index: 'goods_admission_time' },
    { title: '现销量', index: 'sales_volume' },

    { title: '会议目的', index: 'objectives' },
    { title: '产品线', index: 'branching_text' },
    { title: '会议费用', index: 'budget' },
    { title: '专家费用', index: 'expert_fees' },
    { title: '实际花费', index: 'actual_cost' },
    { title: "是否领料", index: "is_picking", render: 'is_picking' },
    { title: "领用原由", index: "picking_memo" },
    { title: "是否补领料", index: "is_recharge", render: 'is_recharge' },
    { title: "领用原由", index: "meeting_summary.picking_memo" },
    { title: '参会人数', index: 'participants' },
    { title: '实际参会人数', index: 'actual_participants' },
    { title: '', index: '', },
    { title: '', index: '', },
    { title: '签到二维码', index: 'qrcode', render: 'qrcode', },
    {
      title: '签到表',
      index: 'meeting_summary.sign_file',
      render: 'sign_file',
    },
    {
      title: '授课人现场照片',
      index: 'meeting_summary.site_files',
      render: 'site_files',
    },
    {
      title: '现场PPT照片',
      index: 'meeting_summary.ppt_files',
      render: 'ppt_files',
    },
    {
      title: '现场全景照片',
      index: 'meeting_summary.panorama_files',
      render: 'panorama_files',
    }];
  /** 基础信息代理商会 */
  basicColumns2: SVColumn[] = [
    { title: '省份', index: 'province.name' },
    { title: '参会单位', index: 'participant_address' },
    { title: '产品名称', index: 'goods.name' },
    { title: '会议目的', index: 'objectives' },
    { title: '产品线', index: 'branching_text' },
    { title: '会议费用', index: 'budget' },
    { title: '专家费用', index: 'expert_fees' },
    { title: '实际花费', index: 'actual_cost' },
    { title: "是否领料", index: "is_picking", render: 'is_picking' },
    { title: "领用原由", index: "picking_memo" },
    { title: "是否补领料", index: "is_recharge", render: 'is_recharge' },
    { title: "领用原由", index: "meeting_summary.picking_memo" },
    { title: '参会人数', index: 'participants' },
    { title: '实际参会人数', index: 'actual_participants' },
    { title: '', index: '', },
    { title: '签到二维码', index: 'qrcode', render: 'qrcode', },
    {
      title: '签到表',
      index: 'meeting_summary.sign_file',
      render: 'sign_file',
    },
    {
      title: '授课人现场照片',
      index: 'meeting_summary.site_files',
      render: 'site_files',
    },
    {
      title: '现场PPT照片',
      index: 'meeting_summary.ppt_files',
      render: 'ppt_files',
    },
    {
      title: '现场全景照片',
      index: 'meeting_summary.panorama_files',
      render: 'panorama_files',
    }];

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
      iif: () => this.i._auth.canEdit,
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal
              .create(
                BasisConferenceAddMaterialComponent,
                { record, btnType: "draw" },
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
            this.conferenceService.deleteConferencesMaterial([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });

          }
        }
      ],
    },
  ];
  // 物料信息
  materialMeetingColumns: STColumn[] = [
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
      iif: () => this.i._auth.canEditSummary,
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal
              .create(
                BasisConferenceAddMaterialComponent,
                { record, btnType: 'replacement' },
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
            this.conferenceService.deleteReplenishConferencesMaterial([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });

          }
        }
      ],
    },
  ];
  // 签到信息
  signColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '签到人', index: 'name' },
    { title: '电话', index: 'phone' },
    { title: '单位名称', index: 'address' },
    { title: '科室或部门', index: 'depart_name' },
    { title: '职称或职位', index: 'position_name' },
    { title: '签到时间', index: 'created_at' },
  ];

  // 协访记录
  protocolRecordColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '拜访医生', index: 'doctor_name' },
    { title: '拜访科室', index: 'hospital_depart_name' },
    { title: '单门诊人次', index: 'outpatients_num' },
    { title: '协访目的', index: 'co_visit_goal' },
    { title: '月处方盒数', index: 'prescription_num' },
    { title: '目标月销量', index: 'sales_num' },
    { title: '竞品名称', index: 'competitive_products_name' },
    { title: '竞品月销量', index: 'competitive_products_sales_num' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      buttons: [
        {
          text: '编辑',
          iif: () => this.deepGet(this.i, '_auth.canEditCoVisit'),
          click: record => {
            this.modal
              .createStatic(
                BasisProtocolRecordComponent,
                {
                  i: { id: 0 },
                  record: this.i,
                  coVisitList: record
                },
                { size: 'md' },
              )
              .subscribe(() => {
                this.tabSelectedIdx = 2;
                this.refresh();
              });
          },
        },
        {
          text: '删除',
          pop: {
            title: '确定要删除吗？',
          },
          iif: () => this.i._auth.canDeleteCoVisit,
          click: (item) => {
            this.conferenceService.removeCovisitRecord([item.id]).subscribe((res) => {
              if (res.code === 0) {
                this.refresh();
              }
            });
          }
        },
      ],
    },
  ];

  // 会议总结 科室会
  meetingColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '核算月份', index: 'accounting_month' },
    { title: '会议效果', index: 'meeting_effect', render: 'meeting_effect' },
    { title: '医生反馈', index: 'doctor_feedback', render: 'doctor_feedback' },
    { title: '解决方法', index: 'solution', render: 'solution' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      iif: () => this.deepGet(this.i, '_auth.canEditSummary'),
      buttons: [
        {
          text: '编辑',
          click: record => {
            this.modal
              .createStatic(
                BasisSummarizeComponent,
                {
                  i: { id: 0 },
                  record: this.i,
                  meetingData: record,
                  isEdit: true,
                },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          },
        },
      ],
    },
  ];
  // 会议总结 代理商会
  meetingColumns2: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '核算月份', index: 'accounting_month' },
    { title: '会议效果', index: 'meeting_effect', render: 'meeting_effect' },
    { title: '代理商反馈', index: 'agent_feedback', render: 'agent_feedback' },
    { title: '解决方法', index: 'solution', render: 'solution' },
    { title: '实际授课人', index: 'lecturer.name' },
    { title: '后续计划', index: 'follow_up_plan', render: 'follow_up_plan' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      iif: () => this.deepGet(this.i, '_auth.canEditSummary'),
      buttons: [
        {
          text: '编辑',
          click: record => {
            this.modal
              .createStatic(
                BasisSummarizeComponent,
                {
                  i: { id: 0 },
                  record: this.i,
                  meetingData: record,
                  isEdit: true,
                },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          },
        },
      ],
    },
  ];
  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept.name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept.name' },
  ];

  constructor(
    public conferenceService: ConferenceService,
    private _injector: Injector,
    private _commonService: CommonService,
    private modalService: NzModalService,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }
  // 签到二维码
  bindIcon(base64) {
    return 'data:image/jpg;base64,' + base64
  }
  addSummarize(): void {
    this.modal
      .createStatic(
        BasisSummarizeComponent,
        {
          i: { id: 0 },
          record: this.i,
          isEdit: false,
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.tabSelectedIdx = 1;
        this.refresh();
      });
  }

  /** 新增协访记录 */
  addProtocolRecord(): void {
    this.modal
      .createStatic(
        BasisProtocolRecordComponent,
        {
          i: { id: 0 },
          record: this.i,
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.tabSelectedIdx = 2;
        this.refresh();
      });
  }

  /** 提交OA审批 */
  submitOaExamine(): void {
    if (this.i.is_picking == 1 && this.i.conferences_material.length <= 0) {
      this._message.info('此会议需领料，请在会议详情添加领料详情！');
      return
    }
    this.conferenceService.conferencesOaCheck(this.i.id).subscribe(res => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 总结提报OA */
  submitOaSummary(): void {
    if (this.i.meeting_summary.is_recharge == 1 && this.i.meeting_summary.conferences_meeting_summary_material.length <= 0) {
      this._message.info('此会议需补领料，请在会议详情添加补领料详情！');
      return
    }
    this.conferenceService
      .summaryConferencesOACheck(this.i.meeting_summary.id)
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
        }
      });
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(BasisConferenceEditComponent, { record: this.i }, { size: 700 })
      .subscribe(boolean => {
        if (boolean) {
          this.initHttpRequest();
        }
      });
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
  // 查看二维码
  viewAttach2(base64) {
    let img = 'data:image/jpg;base64,' + base64
    let imgList = {
      title: '签到二维码',
      src: img,
      desc: '签到二维码',
    }

    this.initImagesIndex = 0;
    this.imagesList.push(imgList)

  }
  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }
  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(
        `/sales_behavior/conferences_pc/get_pn/${this.record.id}`,
        this.routeQureyParams,
      )
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `学术会议(${res.data.prev})`;
            }
          });
          this.i = null;
          this.record.id = res.data.prev;
          this.refresh();
        }
      });
  }

  /** 下一条 */
  next(): void {
    this._commonService
      .onPage(
        `/sales_behavior/conferences_pc/get_pn/${this.record.id}`,
        this.routeQureyParams,
      )
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `学术会议(${res.data.next})`;
            }
          });
          this.i = null;
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `学术会议(${this.record.id})-查看`;
    }
    // 查看
    this.i = await this.conferenceService
      .view(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          this.tableDataProtocolRecord = res.data.co_visit_record;
          let meetingData = [];
          if (res.data.meeting_summary) {
            this.isReplenishmaterial = true
            meetingData.push(res.data.meeting_summary);
            this.replenishMaterialData = res.data.meeting_summary.conferences_meeting_summary_material
          }
          this.tableDataSign = res.data.conferences_sign;
          this.tableDataMeeting = meetingData;
          this.materialData = res.data.conferences_material
        }, 1);
        return res && res.data;
      })
      .catch(error => console.error(error));
  }

  handMetting(type): void {
    this.modal
      .create(
        BasisConferenceHandleMeetingComponent,
        { i: { id: 0 }, record: this.record, btnType: type },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }
  //新增领料
  addMaterial(type): void {
    if (type == 'draw') {
      this.modal
        .create(
          BasisConferenceAddMaterialComponent,
          { i: { conferences_id: this.record.id }, record: {}, btnType: type },
          { size: 'md' },
        )
        .subscribe(() => this.refresh());
    } else {
      this.modal
        .create(
          BasisConferenceAddMaterialComponent,
          { i: { meeting_summary_id: this.i.meeting_summary.id }, record: {}, btnType: type },
          { size: 'md' },
        )
        .subscribe(() => this.refresh());
    }

  }

  /**
   * 批量新增领料信息
   */
  bacthAddMaterial(): void {
    this.modal
      .create(
        MarketingSalereqBatchSelectComponent,
        {
          record: this.i,
          type: 'conference',
          params: { marbasclass: 6502, is_show_all: 1, sys_company_id: 1, show_oa_used: 1 },
        },
        {
          size: 1366,
          modalOptions: { nzWrapClassName: 'bacth-select' },
        },
      )
      .subscribe(() => this.refresh());
  }
}
