import { Component, OnInit, Injector } from '@angular/core';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { ModalHelper } from '@delon/theme';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { transformUploadFile } from '../../../../utils/utils-function';
import { deepGet } from '@delon/util';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { SettlementApplyJcClientTaskEditComponent } from '../edit/edit.component';
import { SettlementApplyJcClientTaskEditDtlComponent } from '../edit-dtl/edit-dtl.component';
import { SettlementApplyJcClientTaskTerminalComponent } from '../terminal/terminal.component';


@Component({
  selector: 'app-settlement-jc-client-task-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class SettlementApplyJcClientTaskViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 附件图片 */
  /** 审批流数据 */
  flowData: Flows;
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /**货品明细url */
  goodsUrl: string;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '区域经理', index: 'creator', render: 'creator' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '省份', index: 'province.name' },
    { title: '推广人', index: 'promoter', render: 'promoter' },
    { title: '身份证号', index: 'id_card_no' },
    { title: '协议编号', index: 'protocol_number' },
    { title: '品类', index: 'goods_class', render: 'goods_class' },
    { title: '效期', index: 'validated_month', render: 'validated_month' },
    { title: '备案日期', index: 'record_date', },
    { title: '备注', index: 'memo' },
    { title: '创建日期', index: 'created_at' },
  ];
  /** 基础 */
  taskColumns: SVColumn[] = [
    { title: '总保证金（元）', index: 'bond_total' },
    { title: '总基量（片）', index: 'basis_sales_volume_total' },
    { title: '总任务量（片）', index: 'task_total' },
  ];
  /**货品明细 */
  goodsColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '品类', index: 'goods_class', render: 'goods_class' },
    { title: '货品', index: 'goods_name', render: 'goods_name' },
    { title: '规格', index: 'goods_type', render: 'goods_type' },
    { title: '配送企业', index: 'delivery_company', render: 'delivery_company' },
    { title: '商业配送价格（元/盒）', index: 'delivery_price' },
    { title: '标准配送费率', index: 'delivery_rate' },
    { title: '中标价(元/盒)', index: 'bid_price' },
    { title: '基内价(元/盒)', index: 'basis_price' },
    { title: '基外价(元/盒)', index: 'outside_basis_price' },
    { title: '总保证金(元)', index: 'task_total.bond_total' },
    { title: '总基量(盒)', index: 'task_total.basis_sales_volume_total' },
    { title: '总基量(片)', index: 'basis_sales_volume_total', render: 'basis_sales_volume_total' },
    { title: '总任务量(盒)', index: 'task_total.task_total' },
    { title: '总任务量(片)', index: 'task_total', render: 'task_total' },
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
                SettlementApplyJcClientTaskEditDtlComponent,
                { record, mainData: this.i },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          },
        },
        {
          text: '终端',
          click: record => {
            this.modal
              .create(
                SettlementApplyJcClientTaskTerminalComponent,
                { record, mainData: this.i },
                { size: 1400 },
              )
              .subscribe(() => this.refresh());
          },
        },
        {
          iif: item => item._auth.delete,
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: record => {
            this._settlementJcService.removeTaskGoods([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.refresh()
              }
            });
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
    { title: 'ID', index: 'updater.id' },
    { title: '姓名', index: 'updater.name' },
    { title: '部门', index: 'updater.dept_name' },
  ];

  constructor(
    private _settlementJcService: SettlementJcService,
    private _injector: Injector,
    private _commonService: CommonService,
    private _modal: ModalHelper,
    private _modalService: NzModalService,
    private _message: NzMessageService,
    private _flowService: FlowService,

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
      case 0:
        break;
      case 1:
      default:
        break;
    }
  }

  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(SettlementApplyJcClientTaskEditComponent, { record: this.i }, { size: 700 })
      .subscribe(boolean => {
        if (boolean) {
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
          opid: '140001',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `客户任务表(${this.record.id})(集采)`;
    }
    this.goodsUrl = `/centralized_procurement/task_goods/list?task_id=${this.record.id}`;
    // 查看
    this.i = await this._settlementJcService
      .viewCentralizedProcurement(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          // this.goodsData = res.data.dtls
        }, 1);
        //销售申请显示关联协议
        return res.data;
      })
      .catch(error => console.error(error));
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      await this._flowService
        .flowCheckData({ flow_id: 22, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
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


  /**新增货品明细 */
  addGoodsDtl() {
    this.modal
      .create(SettlementApplyJcClientTaskEditDtlComponent, { i: { id: 0 }, mainData: this.i }, { size: 700 })
      .subscribe(boolean => {
        if (boolean) {
          this.refresh();
        }
      });
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementJcService.removeTaskGoods(ids).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /**
  * 审批成功回调
  * @param {'check' | 'retreat'} str 可选
  */
  flowCheck(): void {
    this.refresh();
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 22, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
        }
      });
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }
}
