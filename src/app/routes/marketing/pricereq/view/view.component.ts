import { Component, OnInit, Injector } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { deepGet } from '@delon/util';
import { PriceService } from '../../../../service/price.service';
import { transformFloat } from '../../../../utils/utils-function';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { CommonService } from '../../../../service/common.service';
import { MarketingPricereqEditComponent } from '../../../marketing/pricereq/edit/edit.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
@Component({
  selector: 'app-marketing-view',
  templateUrl: './view.component.html',
  styleUrls: ['../pricereq.less'],
})
export class MarketingViewComponent extends ViewBasis implements OnInit {
  i: any;
  history: any = [];
  record: any = {};
  transformFloat: Function = transformFloat;
  /** 审批流数据 */
  flowData: Flows;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'goods.sys_company.name' },
    { title: '客户', index: 'customer', render: 'customer' },
    { title: '创建时间', index: 'created_at' },
    { title: '货品', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '价格类型', index: 'price_type_name' },
    { title: '申请价', index: 'price' },
    { title: 'JS价', index: 'deal_price', render: 'deal_price' },
    { title: '基础价', index: 'base_price', acl: { ability: ['goods.show_base_price'] }, render: 'base_price' },
    { title: '失效日期', index: 'price_expire' },
    { title: '修改时间', index: 'updated_at' },
    { title: '说明', index: 'memo' },
  ];


  /** 调价说明 */
  memoColumns: SVColumn[] = [
    { title: '客户类型', index: 'customer_type_name' },
    { title: '近3个月的销售合计（盒）', index: 'last_three_month_sales' },
    { title: '现月销量（盒）', index: 'sales_num' },
    { title: '调价原因', index: 'adjust_memo' },
    { title: '调价预期效果', index: 'adjust_effect' },
  ];
  /** 审批 */
  checkColumns: SVColumn[] = [
    { title: '审批人ID', index: 'checker.id' },
    { title: '审批人', index: 'checker.name' },
    { title: '部门', index: 'checker.dept_name' },
  ];
  /** 客户 */
  customerColumns: SVColumn[] = [
    { title: 'ID', index: 'customer.id' },
    { title: '姓名', index: 'customer.name' },
    { title: '省份', index: 'customer.province_name' },
    { title: '城市', index: 'customer.city_name' },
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

  historyColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    {
      title: '审批', index: 'check_result', type: 'tag',
      tag: {
        0: { text: '待审批', color: '' },
        1: { text: '已审批', color: 'green' },
      }
    },
    { title: '申请价', index: 'price' },
    { title: 'JS价', index: 'deal_price' },
    { title: '基础价', index: 'dept_goods.base_price', acl: { ability: ['goods.show_base_price'] } },
    { title: '价格类型', index: 'price_type_name', render: 'price_type' },
    { title: '创建人', index: 'creator.name' },
    { title: '货品部门', index: 'dept_goods.goods_dept.name' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '最后修改人', index: 'updater.name' },
    { title: '最后修改日期', type: 'date', index: 'updated_at' },
    { title: '审批日期', type: 'date', index: 'check_at' },
    { title: '说明', index: 'memo', render: 'memo' },
  ];

  constructor(
    private _priceService: PriceService,
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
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
    // 设置前端分页
    this.STConfig.page.front = true;
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(MarketingPricereqEditComponent, { record: this.record }, { size: 'md' }).subscribe((bool) => {
      if (bool) {
        this.refresh();
      }
    });
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService.startFlow({ flow_id: 6, model_id: this.record.id }).subscribe((res) => {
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
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    // 通知主列表更新
    this.dataSend.notify('priceReq');
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/price/request/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `价格申请单(${res.data.prev})`;
          }
        });
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/price/request/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.rts.items.forEach(item => {
          if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
            item.title.text = `价格申请单(${res.data.next})`;
          }
        });
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  // 历史价格最高
  get getHistoryMax(): string {
    const jsPrices = this.history.map(m => m.deal_price > 0 ? parseFloat(m.deal_price) : 0);
    return parseFloat(Math.max.apply(Math, jsPrices)).toFixed(3);
  }

  // 历史价格最低
  get getHistoryMin(): string {
    const jsPrices = this.history.map(m => m.deal_price > 0 ? parseFloat(m.deal_price) : 0);
    return parseFloat(Math.min.apply(Math, jsPrices)).toFixed(3);
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/marketing/pricereq/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) != -1) {
      this.rts.title = `价格申请单(${this.record.id})`;
    }

    // 查看
    this.i = await this._priceService.viewReq(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));

    // 查询历史记录
    this.history = await this._priceService.getPriceRequestList({ ps: 10000, customer_id: this.i.customer_id, goods_id: this.i.goods_id })
      .toPromise().then(res => res.data)
      .catch(error => console.error(error));
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (deepGet(this.i, '_flow.status') != 0 && deepGet(this.i, '_flow.record_id') != null) {
      await this._flowService.flowCheckData({ flow_id: 6, model_id: this.record.id }).subscribe((res) => {
        if (res.code === 0) {
          this.flowData = Object.assign(res.data, { billData: this.i });
        }
      });
    }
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
          opid: '69001',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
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
}
