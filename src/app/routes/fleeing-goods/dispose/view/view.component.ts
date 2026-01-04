import { Component, OnInit, Injector } from '@angular/core';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { ModalHelper } from '@delon/theme';
import { FleeingGoodsDisposeActiveEditComponent } from '../active-edit/active-edit.component';
import { FleeingGoodsDisposeResultEditComponent } from '../result-edit/result-edit.component';
import { FleeingGoodsDisposeFleeingGoodsAddComponent } from '../fleeing-goods-add/fleeing-goods-add.component';
import { FleeingGoodsDisposeResultEditDtlComponent } from '../result-edit-dtl/result-edit-dtl.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { transformUploadFile } from '../../../../utils/utils-function';
import { deepGet } from '@delon/util';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';


@Component({
  selector: 'app-fleeing-goods-dispose-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class FleeingGoodsDisposeViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 审批流数据 */
  flowData: Flows;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /**窜货明细url */
  fleeingGoodsUrl: string;
  /**被窜货方url */
  resultUrl: string
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '年度', index: 'year', render: 'year' },
    { title: '季度', index: 'quarter', render: 'quarter' },
    { title: '来源', index: 'source_type_text' },
    { title: '窜货申请单号', index: 'apply_id' },
    { title: '登记窜货时间', index: 'register_at' },
    { title: '购买凭证时间', index: 'proof_of_buy_at' },
    { title: '提供窜货凭证时间', index: 'proof_of_provide_at' },
  ];
  fleeingColumns: SVColumn[] = [
    { title: '被窜业务员', index: 'unactive_customer.name' },
    { title: '被窜商业公司', index: 'unactive_delivery_company.name' },
    { title: '发现日期', index: 'find_at' },
    { title: '按协议时间提供流向', index: 'is_provide_flow_text' },
    { title: '被窜协议区域', index: 'unactive_accord_area' },
    { title: '保证金（元）', index: 'amount' },
    { title: '被窜部门', index: 'unactive_dept.name' },
    { title: '被窜区域经理', index: 'unactive_user.name' },
    { title: '被窜产品线经理', index: 'unactive_product_manager.name' },
    { title: '被窜分公司领导', index: 'unactive_office_director.name' },
    { title: '被窜大区领导', index: 'unactive_area_manager.name' },
    { title: '被窜事业部领导', index: 'unactive_dept_leader.name' },
    { title: '处理意见', index: 'remark', render: 'remark' },
  ];
  fleeingGoodsColumns: SVColumn[] = [
    { title: '窜货业务员', index: 'customer.name' },
    { title: '窜货商业公司', index: 'delivery_company.name' },
    { title: '窜货客户性质', index: 'customer_type_text' },
    { title: '流向核实', index: 'flow_verify_text' },
    { title: '窜货协议区域', index: 'agreement_area' },
    { title: '窜货省份', index: 'province' },
    { title: '保证金', index: 'guarantee_amount' },
    { title: '窜货部门', index: 'dept.name' },
    { title: '窜货区域经理', index: 'user.name' },
    { title: '窜货产品线经理', index: 'product_manager.name' },
    { title: '窜货分公司领导', index: 'office_director.name' },
    { title: '窜货大区领导', index: 'area_manager.name' },
    { title: '窜货事业部领导', index: 'dept_leader.name' },
    { title: '窜货分类', index: 'category_text' },
    { title: '窜货原因分析及杜绝措施', index: 'analysis_remark', render: 'analysis_remark' },
    { title: '其他窜货描述', index: 'other_remark', render: 'other_remark' },
  ];
  resultColumns: SVColumn[] = [
    { title: '是否计被窜方管理层业绩', index: 'calc_unactive_performance_text' },
    { title: '窜货完结日期', index: 'finish_at' },
    { title: '被窜完结日期', index: 'unactive_finish_at' },
    { title: '处理结束时间', index: 'handle_at' },
    { title: '窜货超出时间', index: 'exceed_at' },
    { title: '被窜超出时间', index: 'unactive_exceed_at' },
    { title: '是否处理', index: 'is_handle_text' },
    { title: '处理结果', index: 'handle_result' },
    { title: '备注', index: 'remark', render: 'remark' },
  ];
  /** 窜货明细 */
  fleeingDtlColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '序号', index: 'id' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '批号', index: 'batch_no' },
    { title: '箱码', index: 's_batch_no' },
    { title: '盒码', index: 'box_code' },
    { title: '被窜省份/地区', index: 'unactive_area' },
    { title: '购买窜货的终端( 商业名称)', index: 'delivery_company_purchase' },
    { title: '购货售价', index: 'sale_price' },
    { title: '影响到的终端或医院', index: 'delivery_company_effect' },
    { title: '被窜终端与窜货终端大概距离', index: 'distance' },
    { title: '处理意见', index: 'deal_remark' },
    { title: '曾经处理', index: 'is_handle_once', render: 'is_handle_once', },
    { title: '曾处理结果', index: 'handle_once_result' },
    { title: '发货单号', index: 'sale_request_id' },
    { title: '发货日期', index: 'ddate' },
    { title: 'JS价', index: 'deal_price' },
    { title: '窜货近半年月均销量（盒）', index: 'sales_month' },
    { title: '被窜近半年月均销量（盒）', index: 'unactive_sales_half_year' },
    { title: '被窜终端或医院的月均销量（盒）', index: 'unactive_sales_month' },
  ];
  /** 处理结果 */
  resultDtlColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', },
    { title: '序号', index: 'id' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '批号', index: 'batch_no' },
    { title: '箱码', index: 's_batch_no' },
    { title: '盒码', index: 'box_code' },
    { title: '发货单号', index: 'sale_request_id' },
    { title: '发货日期', index: 'ddate' },
    { title: 'JS价', index: 'deal_price' },
    { title: '发货件数', index: 'iquantity' },
    { title: '分值', index: 'score' },
    { title: '窜货方分值（-）', index: 'score_divide_amount' },
    { title: '被窜货方分值（+）', index: 'unactive_score_divide_amount' },
    { title: '窜货方金额（-）', index: 'divide_amount' },
    { title: '被窜货方金额（+）', index: 'unactive_divide_amount' },
    { title: '窜货扣款制度', index: 'deduction_rule' },
    { title: '窜货件数', index: 'ch_iquantity' },
    { title: '处罚金额', index: 'penalty_amount' },
    { title: '凭证费用', index: 'voucher_fee' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                FleeingGoodsDisposeResultEditDtlComponent,
                { record, mainData: this.i },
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
    { title: '部门', index: 'creator.dept_name' },
  ];

  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  constructor(
    private _fleeingGoodsService: FleeingGoodsService,
    private _flowService: FlowService,
    private _injector: Injector,
    private _commonService: CommonService,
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

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {

  }

  /** 下一条 */
  next(): void {

  }
  /** 标签切换 */
  tabsChange(value): void {
    this.currentTabIndex = value;
    switch (value) {
      case 1:
        break;
      case 2:
      default:
        break;
    }
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 19, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat' | 'careOf'} str 可选
   */
  flowCheck(type): void {
    this.refresh();
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `窜货处理(${this.record.id})`;
    }
    /**被窜货方url */
    this.fleeingGoodsUrl = `/fleeing-goods/handle/dtl/list?handle_id=${this.record.id}`;
    /**被窜货方url */
    this.resultUrl = `/fleeing-goods/handle/dtl/result-list?handle_id=${this.record.id}`
    // 查看
    this.i = await this._fleeingGoodsService.viewFleeingGoodsDisposeDtl(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));

    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      await this._flowService
        .flowCheckData({ flow_id: 19, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  /**窜货方编辑 */
  activeEdit(): void {
    this._modal.createStatic(FleeingGoodsDisposeActiveEditComponent, { record: this.i }, { size: 'md' }).subscribe(() => this.refresh());
  }
  /**处理结果编辑 */
  resultEdit(): void {
    this._modal.createStatic(FleeingGoodsDisposeResultEditComponent, { record: this.i }, { size: 800 }).subscribe(() => this.refresh());
  }
  /**窜货明细新增 */
  fleeingGoodsAdd(): void {
    this._modal.createStatic(FleeingGoodsDisposeFleeingGoodsAddComponent, { i: { handle_id: this.i.id }, record: this.i }, { size: 800 }).subscribe(() => this.refresh());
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

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }

  /**删除细单 */
  removeDtl(): void {
    const ids: number[] = this.getRowCheckIds();
    this._fleeingGoodsService.removeFleeingGoodsDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }
  /** 上传附件 */
  basicUpload(e): void {
    e.stopPropagation();
    const f = transformUploadFile(deepGet(this.i, 'attach_files'));
    this.modal
      .createStatic(
        AttachUploadComponent,
        {
          pkid: deepGet(this.i, 'id'),
          opid: '90002',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }

}
