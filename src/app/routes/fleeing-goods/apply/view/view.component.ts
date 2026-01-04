import { Component, OnInit, Injector } from '@angular/core';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { ModalHelper } from '@delon/theme';
import { FleeingGoodsApplyUnactiveEditComponent } from '../unactive-edit/unactive-edit.component';
import { FleeingGoodsApplyAactiveEditComponent } from '../active-edit/active-edit.component';
import { FleeingGoodsApplyapplySplitOrderEditComponent } from '../split-order/split-order.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { FleeingGoodsApplyEditComponent } from '../edit/edit.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { deepGet } from '@delon/util';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';

@Component({
  selector: 'app-fleeing-goods-apply-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class FleeingGoodsApplyViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /**被窜货方url */
  unactiveUrl: string;
  /**被窜货方url */
  activeUrl: string
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '年度', index: 'year', render: 'year' },
    { title: '季度', index: 'quarter', render: 'quarter' },
    { title: '来源', index: 'source_type_text' },
    { title: '分单完成', index: 'split_order_text' },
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
  /** 被窜货方 */
  unactiveColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '序号', index: 'id' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '批号', index: 'batch_no' },
    { title: '箱码', index: 's_batch_no' },
    { title: '盒码', index: 'box_code' },
    { title: '被窜省份/地区', index: 'unactive_area' },
    { title: '被窜近半年月均销量（盒）', index: 'unactive_sales_half_year' },
    { title: '被窜终端或医院的月均销量（盒）', index: 'unactive_sales_month' },
    { title: '购买窜货的终端( 商业名称)', index: 'delivery_company_purchase' },
    { title: '购货售价', index: 'sale_price' },
    { title: '影响到的终端或医院', index: 'delivery_company_effect' },
    { title: '被窜终端与窜货终端大概距离', index: 'distance' },
    { title: '处理意见', index: 'deal_remark' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      acl: {
        ability: ['fleeing.apply.dtl.unactive.edit'],
      },
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                FleeingGoodsApplyUnactiveEditComponent,
                { record, mainData: this.i },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          },
        },
      ],
    },
  ];
  /** 窜货方 */
  activeColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', },
    { title: '序号', index: 'id' },
    { title: '分单完成', index: 'is_split_text' },
    { title: '编号', index: 'handle_id' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '批号', index: 'batch_no' },
    { title: '箱码', index: 's_batch_no' },
    { title: '盒码', index: 'box_code' },
    { title: '曾经处理', index: 'is_handle_once_text' },
    { title: '曾处理结果', index: 'handle_once_result' },
    { title: '发货单号', index: 'sale_request_id', render: 'sale_request_id' },
    { title: '开单人', index: 'sale_request_creator' },
    { title: '发货日期', index: 'ddate' },
    { title: 'JS价', index: 'deal_price' },
    { title: '窜货区域经理', index: 'user.name' },
    { title: '窜货部门', index: 'dept.name' },
    { title: '窜货客户姓名', index: 'customer.name' },
    { title: '窜货商业公司', index: 'delivery_company.name' },
    { title: '窜货近半年月均销量（盒）', index: 'sales_month' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      acl: {
        ability: ['fleeing.apply.dtl.edit'],
      },
      buttons: [
        {
          iif: item => item._auth.edit_list,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                FleeingGoodsApplyAactiveEditComponent,
                { record, mainData: this.i },
                { size: 'md' },
              )
              .subscribe(() => this.refresh());
          },
        },
      ],
    },
  ];
  constructor(
    private _fleeingGoodsService: FleeingGoodsService,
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
    this.i = null;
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
      .create(FleeingGoodsApplyEditComponent, { record: this.i }, { size: 700 })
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
          opid: '90001',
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
      this.rts.title = `窜货申请(${this.record.id})`;
    }
    /**被窜货方url */
    this.unactiveUrl = `/fleeing-goods/apply/dtl/unactive-list?apply_id=${this.record.id}`;
    /**被窜货方url */
    this.activeUrl = `/fleeing-goods/apply/dtl/list?apply_id=${this.record.id}`
    // 查看
    this.i = await this._fleeingGoodsService.viewFleeingGoodsApply(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));
  }

  /**被窜货方新增 */
  unactiveAdd(): void {
    this._modal.createStatic(FleeingGoodsApplyUnactiveEditComponent, { i: { id: 0 }, minData: this.i }, { size: 'md' }).subscribe(() => this.reload());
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
    this._fleeingGoodsService.deleteFleeingGoodsApplyDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**提交 */
  submitDtl(): void {
    this._fleeingGoodsService.submitFleeingGoodsApply(this.i.id).subscribe(res => {
      if (res.code === 0) {
        this._modalService.success({
          nzTitle: '操作成功！',
          nzContent: '被窜货信息已提交！'
        });
        this.refresh()
      }
    });
  }
  /**取消提交 */
  cancelSubmitDtl(): void {
    this._fleeingGoodsService.cancleSubmitFleeingGoodsApply(this.i.id).subscribe(res => {
      if (res.code === 0) {
        this._modalService.success({
          nzTitle: '操作成功！',
          nzContent: '被窜货信息已取消提交！'
        });
        this.refresh()
      }
    });
  }

  /**生成 */
  generateData(): void {
    this._fleeingGoodsService.generateFleeingGoodsApply(this.i.id).subscribe(res => {
      if (res.code === 0) {
        this.refresh()
      }
    });
  }
  /**取消生成 */
  cancelGenerateData(): void {
    this._fleeingGoodsService.cancleGenerateFleeingGoodsApply(this.i.id).subscribe(res => {
      if (res.code === 0) {
        this.refresh()
      }
    });
  }

  /**分单 */
  splitData(): void {
    const ids: number[] = this.getRowCheckIds();
    if (ids.length <= 0) {
      this._message.info('请先选择细单~');
      return
    }
    let data = {
      id: ids[0]
    }
    this.modal
      .create(
        FleeingGoodsApplyapplySplitOrderEditComponent,
        { record: data, apply_dtl_ids: ids, mainData: this.i },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }


  /**
 * 明细响应数据预处理函数钩子
 * @param {STData[]} data
 * @returns {STData[]}
 */
  resprocessCallback(data: any[]): any[] {
    data.forEach(item => {
      if ('edit_list' in item._auth && !item._auth.edit_list) {
        item.disabled = true;
      }
    });
    return data;
  }
}
