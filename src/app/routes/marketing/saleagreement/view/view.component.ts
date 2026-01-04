import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  TemplateRef,
} from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { deepGet } from '@delon/util';
import { format } from 'date-fns';
import { NzModalService, NzTableComponent } from 'ng-zorro-antd';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { CommonService } from '../../../../service/common.service';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { MarketingSaleagreementEditComponent } from '../edit/edit.component';
import { MarketingSaleagreementEditDtlComponent } from '../edit-dtl/edit-dtl.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { MarketingSaleagreementBatchEditDtlComponent } from '../batch-edit-dtl/batch-edit-dtl.component';
import { MarketingSaleagreementPriceGoodsDtlComponent } from '../price-goods-dtl/price-goods-dtl.component';
import { MarketingSaleagreementEditHospitalQuarterComponent } from '../edit-hospital-quarter/edit-hospital-quarter.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { ContentComponent } from '../../../../shared/components/select-table/content/content';
import { selectTableConfig } from '../../../../shared/components/select-table/select-table.config';
import { MarketingSaleagreementDeliveryDetailComponent } from '../delivery-detail/delivery-detail.component';

@Component({
  selector: 'app-marketing-saleagreement-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class MarketingSaleagreementViewComponent extends ViewBasis
  implements OnInit {
  record: any = {};
  i: any;
  dtlListReq: any;
  isEidt: boolean;
  /** 销售协议 */
  agreement: any[];
  /** 审批流数据 */
  flowData: Flows;
  /** 货品 */
  goods: any[];
  /** 新增细单内容 */
  @ViewChild('modelContent', { static: true }) modelContent: TemplateRef<any>;
  /** 细单表格 */
  @ViewChild('dtlTable', { static: true }) dtlTable: NzTableComponent;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '商业公司', index: 'company.name', render: 'company' },
    { title: '协议类型', index: 'type_name', render: 'type_name' },
    { title: '协议编号', index: 'agno' },
    { title: '签署日期', index: 'sign_date' },
    { title: '协议生效日', index: 'begin_date' },
    { title: '协议终止日', index: 'end_date' },
    { title: '审核编码', index: 'verify_code', render: 'verify_code' },
    { title: '货款JS方式', index: 'settle_type_name' },
    { title: '其他JS方式', index: 'other_settle_type' },
    { title: '付款方式', index: 'pay_type', render: 'pay_type' },
    { title: '其他商业公司', index: 'other_company' },
    { title: '协议销售范围', index: 'cover_area' },
    { title: '授信周期', index: 'pass_date' },
    { title: '授信金额', index: 'pass_sum' },
    { title: '保证金', index: 'deposit' },
    { title: '退保证金条款', index: 'return_team' },
    { title: '补充条款', index: 'supplementary_provision' },
    { title: '是否有效', index: 'is_date_valid', render: 'is_date_valid' },
    { title: '备注', index: 'memo' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 授信协议信息 */
  creditColumns: SVColumn[] = [
    { title: '法人委托人', index: 'client' },
    { title: '委托有效日', index: 'entrust', render: 'entrust' },
    { title: '授信申请表', index: 'sx_table', render: 'sx_table' },
    { title: '审批表信息', index: 'check_table' },
    { title: '货款方式', index: 'hk_type_text' },
    {
      title: '商业公司调查表',
      index: 'company_table',
      render: 'company_table',
    },
    { title: '填表日期', index: 'write_date' },
  ];
  /** 购销合同信息 */
  sellColumns: SVColumn[] = [
    { title: '质量标准', index: 'quality_standard' },
    { title: '运输费用', index: 'shipping_fee' },
    { title: '运输方式', index: 'shipping_method' },
    { title: '付款方式及合同期限', index: 'pay_and_valid' },
    { title: '违约责任', index: 'breach_of_contract' },
    { title: '双方约定事项', index: 'agreement_matter' },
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
  /** 协议细单 */
  dtlColumns: STColumn[] = [];

  /** 季度开发进度 */
  quarterQrogressColumns: STColumn[] = [
    { title: 'ID', index: 'id', width: '80px' },
    { title: '货品', index: 'goods.name', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '1季度', index: 'agreement_season.s1' },
    { title: '2季度', index: 'agreement_season.s2' },
    { title: '3季度', index: 'agreement_season.s3' },
    { title: '4季度', index: 'agreement_season.s4' },
    {
      title: '全年开发进度',
      index: 'sum_season',
      iif: () => this.deepGet(this.i, 'type') == 7,
    },
    {
      title: '全年任务量',
      index: 'sum_month',
      iif: () => this.deepGet(this.i, 'type') == 7,
    },
  ];

  /**细单显示选项 */
  checkOptions: object = {
    mothTask: {
      name: '月任务量',
      show: false,
      checked: false,
      type: [1, 4, 7, 10],
    },
    quarterQrogress: {
      name: '季度开发进度',
      show: false,
      checked: false,
      type: [1, 4, 7],
    },
    hospitalPromote: {
      name: '医院推广销量',
      show: false,
      checked: false,
      type: [10],
    },
    hospitalQuarter: {
      name: '医院季度开发进度',
      show: false,
      checked: false,
      type: [10],
    },
  };

  checkKeys: any[] = [];

  constructor(
    private _saleagreementService: SaleagreementService,
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private modalService: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.checkKeys = Object.keys(this.checkOptions);

    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        MarketingSaleagreementEditComponent,
        { record: this.i },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.initHttpRequest();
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
          opid: '67025',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }

  /** 新增协议细单 */
  addDtl(value): void {
    this.modal
      .createStatic(
        MarketingSaleagreementEditDtlComponent,
        {
          i: { id: 0 },
          mainRecord: this.i,
          agreementId: this.record.id,
          addType: value
        },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /** 新增价格商品 */
  addGoods(): void {
    this.modal
      .createStatic(
        MarketingSaleagreementPriceGoodsDtlComponent,
        {
          mainRecord: this.i,
          agreementId: this.record.id,
        },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /**
   * @description: 新增季度开发任务
   */
  addHQuarter(): void {
    this.modal
      .createStatic(
        MarketingSaleagreementEditHospitalQuarterComponent,
        {
          id: this.record.id,
        },
        { size: 'md' },
      )
      .subscribe(() => this.initHttpRequest());
  }

  /** 批量新增细单 */
  batchAddDetail(): void {
    this.modal
      .createStatic(
        MarketingSaleagreementBatchEditDtlComponent,
        {
          mainRecord: this.i,
          agreementId: this.record.id,
        },
        { size: 'md' },
      )
      .subscribe(() => this.st.reload());
  }

  /**
   * 编辑主单审核编码字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editVerifyChange(value, item, instance): void {
    this._saleagreementService.editVerifyCode(item.id, value).subscribe(res => {
      if (res.code === 0) {
        instance.loading = false;
        this.refresh();
      } else {
        instance.recoverValue();
      }
    });
  }

  /**
   * 编辑细单供货价字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editDtlChange(value, item, instance): void {
    this._saleagreementService
      .editDtl(item.id, Object.assign(item, value))
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
          this.st.reload();
        } else {
          instance.recoverValue();
        }
      });
  }
  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(
        ImportFileComponent,
        {
          title: '协议细单',
          tempUrl: `/agreement/import-dtls/temp-download?agreement_id=${this.record.id}`,
          fileName: `${this.i.type_name}-导入模板`,
          url: '/agreement/import-dtls',
          uploadParams: { agreement_id: this.record.id },
        },
        { size: 'sm' },
      )
      .subscribe(() => this.reload());
  }
  /** 同步价格申请 */
  synchronizationPrice(): void { }
  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.dtlListReq = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/agreement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `协议查看(${res.data.prev})`;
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
    this._commonService
      .onPage(`/agreement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `协议查看(${res.data.next})`;
            }
          });
          this.i = null;
          this.record.id = res.data.next;
          this.initHttpRequest();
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
    //生效时间小于60天 提醒
    if (
      this.i.begin_date &&
      this.i.end_date &&
      new Date(this.i.end_date).getTime() -
      new Date(this.i.begin_date).getTime() <=
      60 * 24 * 60 * 60 * 1000
    ) {
      this.modalService.confirm({
        nzTitle: '提醒',
        nzContent: '该协议生效期过短，是否继续新建流程？',
        nzOkText: '确定',
        nzCancelText: '取消',
        nzBodyStyle: { padding: '32px 32px 24px' },
        nzOnOk: () => {
          this._flowService
            .startFlow({ flow_id: 5, model_id: this.record.id })
            .subscribe(res => {
              if (res.code === 0) {
                this.refresh();
              }
            });
        },
      });
    } else {
      this._flowService
        .startFlow({ flow_id: 5, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.refresh();
          }
        });
    }
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }

  /** 协议细单删除 */
  removeDtl(): void {
    const ids: number[] = this.getRowCheckIds();
    this._saleagreementService.removeDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.st.reload();
      }
    });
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

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    // 通知主列表更新
    this.dataSend.notify('agreementRes');
    this.updatedUrlParams(`/marketing/saleagreement/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) != -1) {
      this.rts.title = `协议查看(${this.record.id})`;
    }

    // 查看
    this.i = await this._saleagreementService
      .view(this.record.id)
      .toPromise()
      .then(res => res.data)
      .catch(error => console.error(error));

    this.setType2Page();

    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      await this._flowService
        .flowCheckData({ flow_id: 5, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  /**
   * @description: 获取细单列表
   */
  async reloadDtl(): Promise<any> {
    this.dtlListReq = await this._saleagreementService
      .getDtlData({ agreement_id: this.record.id })
      .toPromise()
      .then(res => res.data)
      .catch(error => console.error(error));
  }

  /**
   * @description: 根据协议类型生成页面参数
   */
  setType2Page(): void {
    this.setTableColumns();
    this.setTableCheckOption();
  }

  /**
   * @description: 设置CheckOption
   */
  setTableCheckOption() {
    const type = this.i.type || -1;
    this.checkKeys.map(key => {
      if (this.checkOptions[key].type.indexOf(type) > -1)
        this.checkOptions[key].show = true;
    });
  }

  /**
   * @description: 设置table列
   */
  setTableColumns(): void {
    const type = this.i.type || -1;
    const allColumn: STColumn[] = [
      { title: '单位', index: 'goods.unit' },
      { title: '供货价', index: 'price', render: 'price' },
      { title: '借支协议ID', index: 'agreement', render: 'agreement' },
      { title: '一级商业分销价', index: 'l1_price' },
      { title: '二级商业分销价', index: 'l2_price' },
      { title: '终端采购价', index: 'purchase_price' },
      { title: '终端零售价', index: 'retail_price' },
      { title: '全年任务量', index: 'sum_month' },
      { title: '全年开发进度', index: 'sum_season' },
      { title: '数量', index: 'buysell_quantity' },
      { title: '单价', index: 'buysell_price' },
      { title: '总金额', index: 'buysell_total_amount' },
      {
        title: '不含税金额',
        index: 'buysell_exclude_tax',
        render: 'buysell_exclude_tax',
      },
      { title: '推广费', index: 'fee' },
      { title: '区域', index: 'big_product_area' },
      { title: '医院名称', index: 'big_product_hospital_name' },
      { title: '医院等级', index: 'big_product_hospital_level' },
      { title: '开发保证金', index: 'big_product_bond' },
      { title: '开发支持(元)', index: 'big_product_support' },
      { title: '开发期', index: 'big_product_cycle' },
      { title: '三个月医院采购量', index: 'big_product_season_buy' },
      { title: '开发奖励金额', index: 'big_product_award' },
      {
        title: '开始时间',
        type: 'date',
        dateFormat: 'YYYY-MM-DD',
        index: 'discount_start',
      },
      {
        title: '结束时间',
        type: 'date',
        dateFormat: 'YYYY-MM-DD',
        index: 'discount_end',
      },
      { title: '期限内达到销量', index: 'discount_sales' },
      { title: '销售单位', index: 'discount_unit_text' },
      { title: '销售折扣', index: 'discount' },
      { title: '商业采购价', index: 'ju_buy_price' },
      { title: '平台中标价', index: 'ju_bid_price' },
    ];
    const fixedColumn: STColumn[] = [
      { title: 'ID', index: 'id', type: 'checkbox' },
      { title: 'ID', index: 'id', width: '80px' },
      { title: '货品', index: 'goods.name', render: 'goods' },
      { title: '规格', index: 'goods.type' },
    ];
    let columnKey = [];
    let column = [];

    switch (type) {
      // 通用协议
      case 1:
      case 4:
        columnKey = [
          'goods.unit',
          'price',
          'agreement',
          'l1_price',
          'l2_price',
          'purchase_price',
          'retail_price',
          'sum_month',
          'sum_season',
        ];
        break;
      // 购销协议
      case 2:
      case 6:
        columnKey = [
          'goods.unit',
          'agreement',
          'buysell_quantity',
          'buysell_price',
          'buysell_total_amount',
          'buysell_exclude_tax',
        ];
        break;
      // 授信协议 && 配送协议
      case 3:
      case 5:
        columnKey = [
          'goods.unit',
          'price',
          'agreement',
          'l1_price',
          'l2_price',
          'purchase_price',
          'retail_price',
        ];
        break;
      // 推广协议
      case 7:
        columnKey = [
          'goods.unit',
          'price',
          'agreement',
          'l1_price',
          'l2_price',
          'purchase_price',
          'retail_price',
          'fee',
        ];
        break;
      // 大产品协议
      case 8:
        columnKey = [
          'goods.unit',
          'agreement',
          'big_product_area',
          'big_product_hospital_name',
          'big_product_hospital_level',
          'big_product_bond',
          'big_product_support',
          'big_product_cycle',
          'big_product_season_buy',
          'big_product_award',
        ];
        break;
      // 折扣协议
      case 9:
        columnKey = [
          'agreement',
          'discount_start',
          'discount_end',
          'discount_sales',
          'discount_unit_text',
          'discount',
        ];
        break;
      // 居间推广协议
      case 10:
        columnKey = ['goods.unit', 'agreement', 'ju_buy_price', 'ju_bid_price'];
        break;
      default:
        break;
    }

    columnKey.forEach(key => {
      allColumn.forEach(item => {
        if (item.index == key) column.push(item);
      });
    });

    column.push({
      title: '操作',
      width: '60px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth.edit,
          click: record => {
            this.modal
              .createStatic(
                MarketingSaleagreementEditDtlComponent,
                {
                  record,
                  mainRecord: this.i,
                },
                { size: 'md' },
              )
              .subscribe(() => this.st.reload());
          },
        },
        {
          text: (item) => `发货(${item.times ? item.times : 0})`,
          click: record => {
            this.modal
              .createStatic(
                MarketingSaleagreementDeliveryDetailComponent,
                {
                  record,
                  pageType: 'saleagreement'
                },
                { size: 1200 },
              )
              .subscribe(() => this.st.reload());
          },
        },
        {
          iif: item => item._auth.delete,
          text: () => `<span class='red'>删除</span>`,
          type: 'del',
          popconfirm: true,
          click: record => {
            this._saleagreementService.removeDtl([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        },
      ],
    });

    this.dtlColumns = fixedColumn.concat(column);
  }
}
