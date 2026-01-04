import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { Observable } from 'rxjs';
import { ACLService } from '@delon/acl';
import { debounceTime } from 'rxjs/operators';
import { NzModalService, NzMessageService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { MarketingSalereqEditComponent } from '../edit/edit.component';
import { SalereqService } from '../../../../service/salereq.service';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { transformSTColumnFilterMenu, transformUploadFile } from '../../../../utils/utils-function';
import { PrintComponent } from '../print/print.component';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { MarketingSalereqEditFlowStateComponent } from '../edit-flow-state/edit-flow-state.component';
import { LogisticsManagementLogisticsTagsEditComponent } from '../../../logistics-management/logistics-tags/edit/edit.component';
import { userConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { MarketingSalereqGoodsAwaitingReturnListComponent } from '../goods-awaiting-return/list.component';
import { MarketingSalereqEditWarehouseAddressComponent } from '../edit-warehouse-address/edit.component';
import { LogisticsTagsPrint } from '../../../../shared/prints-tpl/logistics-tags/logistics-tags.print';

@Component({
  selector: 'app-marketing-salereq-list',
  templateUrl: './list.component.html',
  styleUrls: ['../view.component.less'],
  providers: [FullSpinService],
})
export class MarketingSalereqListComponent extends TableBasis implements OnInit {
  url: string = '/sale_request/list';
  searchRecallKey: string = 'selereq';
  /** 假数据 */
  dept_data: any = this.cacheService.getNone('dept');
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 跟ERP对接的所属公司 */
  uf_company_ids: number[] = [];
  /** 当前标签下标 */
  tabIndex: number = 0;
  /** 当前标签的权限 */
  currentTabAbility: string = 'salereq.index';
  /** 待退货数量 */
  returnCount: number = 0;
  /** 是否隐藏所有页签 */
  hideAllTabs: boolean = false;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据', ability: 'salereq.index' },
    { name: '待退货', ability: 'salereq.return.index' },
    { name: '待我审批', ability: 'salereq.check_to_me.index' },
  ];
  /** 是否生成发货单|生成换货单参数 */
  isExchange: number = 1;
  /** 是否生成退货单 */
  isBack: number = 1;
  /** 是否生成空换单 */
  need_to_exchange: number = 0;
  /** 区域经理id */
  exchange_user_id: any = null
  /** 获取换货单模板 */
  @ViewChild('exchangeTpl', { static: true }) exchangeTpl: TemplateRef<any>;
  /** 获取退货单模板 */
  @ViewChild('backTpl', { static: true }) backTpl: TemplateRef<any>;
  /** 区域经理 */
  userConfig: selectModal = userConfig({});
  /** 区域经理数据 */
  userData: any = {};
  /** 所属公司 */
  sys_company_id: any = null;
  /** 所属公司数据 */
  sys_company_data: any = this.cacheService.getNone('companies')
  @ViewChild('uploadTpl', { static: true }) uploadTpl: TemplateRef<any>;
  // 待退货列表
  @ViewChild('goodsAwaitingReturnList', { static: true })
  goodsAwaitingReturnList: MarketingSalereqGoodsAwaitingReturnListComponent;

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '申请单号',
        ui: { placeholder: '请填写申请单号' },
      },
      delivery_no: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请填写发货单号' },
      },
      invoice_no: {
        type: 'string',
        title: '发票号',
        ui: { placeholder: '请输入发票号' }
      },
      ysbang_order_id: {
        type: 'string',
        title: '电商订单',
        ui: { placeholder: '请填写电商订单' },
      },
      customer_name: {
        type: 'string',
        title: '客户',
        ui: { placeholder: '请填写客户' },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请填写配送公司' },
      },
      sendto_name: {
        type: 'string',
        title: '收货人',
        ui: { placeholder: '请填写收货人' },
      },
      'filter[sys_company_id][]': {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      'flow_status[]': {
        type: 'string',
        title: '审批状态',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'],
        ui: {
          widget: 'select',
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择审批状态',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请填写货品名称' },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请填写货品规格' },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: { placeholder: '请填写货品ID' },
      },
      is_fh: {
        type: 'string',
        title: '是否发货',
        ui: { widget: 'select', placeholder: '请选择是否发货' },
        enum: this.cacheService.getNone('ddl')['SALE_REQ.STATE'],
      },
      'types[]': {
        type: 'string',
        title: '订单类型',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择订单类型',
          mode: 'multiple',
        },
        enum: this.cacheService.getNone('ddl')['SALE_REQ.TYPE'],
      },
      is_sync_fhd: {
        type: 'string',
        title: '同步发货',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择同步发货'
        },
        enum: [
          { label: '全部', value: null },
          { label: '已同步', value: 1 },
          { label: '未同步', value: 0 },
        ],
      },
      is_jsl: {
        type: 'string',
        title: 'JSL',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择JSL'
        },
        enum: [
          { label: '全部', value: null },
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      is_js: {
        type: 'string',
        title: '是否JS',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否已结算'
        },
        enum: [
          { label: '全部', value: null },
          { label: '已结算', value: 1 },
          { label: '未结算', value: 0 },
        ],
      },
      payment_type: {
        type: 'string',
        title: '付款方式',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.PAYMENT_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择付款方式',
        },
      },
      create_date_from: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          end: 'create_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      create_date_to: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      update_date_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'update_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      update_date_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      delivery_date: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      batch: {
        type: 'string',
        title: '批号小号',
        ui: { placeholder: '请填写批号小号' },
      },
      batch_no: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请填写批号(包含有些批号的销售申请单)' },
      },
      has_ticket_discount: {
        type: 'string',
        title: '是否关联票折',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否退货'
        },
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      need_to_ship: {
        type: 'string',
        title: '是否需收货',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否需收货'
        },
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      has_express_label: {
        type: 'string',
        title: '标签',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择标签'
        },
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      sendto_require: {
        type: 'string',
        title: '发货要求',
        enum: this.cacheService.getNone('ddl')['SALE_REQUEST.SENDTO_REQUIRE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择付款方式',
        },
      },
      is_group_delivery: {
        type: 'string',
        title: '拼单送货上门',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择拼单送货上门'
        },
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', type: 'link', fixed: 'left', width: '60px', render: 'id' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'filter[sys_company_id]',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '换货', index: 'exchange_sale_request', render: 'exchange_sale_request' },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '标签', index: 'has_express_label',
      render: 'has_express_label',
      filter: {
        multiple: false,
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ]
      },
    },
    {
      title: '发货要求', index: 'sendto_require_name',
      filter: {
        key: 'sendto_require',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQUEST.SENDTO_REQUIRE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '指定发货日期', index: 'design_sendto_date' },
    {
      title: '拼单送货上门', index: 'is_group_delivery',
      type: 'tag',
      tag: {
        0: { text: '否', color: 'red' },
        1: { text: '是', color: 'green' },
      },
      filter: {
        multiple: false,
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ]
      },
    },
    {
      title: '状态',
      index: 'flow_status',
      render: 'flow_status',
      format: (item) => item.flow_status_name,
      filter: {
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'], 'label', 'value'),
      }
    },
    {
      title: '发货', index: 'state', render: 'state',
      filter: {
        key: 'is_fh',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.STATE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '客户', index: 'customer_name', render: 'customer' },
    { title: '配送公司', index: 'company.name', render: 'company' },
    { title: '收货人', index: 'sendto_name' },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '总金额', sort: true, index: 'total' },
    { title: '总折扣金额', sort: true, index: 'total_discount' },
    { title: '折后金额', sort: true, index: 'real_total' },
    { title: '窜货未处理', index: 'fleeing_goods', render: 'fleeing_goods' },
    {
      title: '核销', index: 'hxw', type: 'yn', yn: { truth: 1 },
      filter: {
        key: 'hxw',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: 'JS完', index: 'jsw', type: 'yn', yn: { truth: 1 },
      filter: {
        key: 'jsw',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALEREQ.JSWAN'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '最后更新人', index: 'updater.name', render: 'updater' },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at', dateFormat: 'YYYY-MM-DD' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at', dateFormat: 'YYYY-MM-DD' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      render: 'action',
      // buttons: [
      //   {
      //     iif: (item) => item._auth.edit,
      //     text: '编辑',
      //     click: (record) => {
      //       this.modal.create(MarketingSalereqEditComponent,
      //         { record },
      //         {
      //           size: 'md',
      //           modalOptions: { nzClassName: 'modalFixedHeight' }
      //         }).subscribe(() => this.reload());
      //     }
      //   },
      //   {
      //     text: '上传附件',
      //     iif: (item) => item._auth.edit,
      //     click: (record) => {
      //       this.uploadFile(record.id, record.attach_files, () => this.reload()).subscribe(() => this.reload());
      //     }
      //   },
      //   {
      //     iif: (item) => item._auth.print,
      //     text: '打印',
      //     click: (record: any) => {
      //       this.print(record, { type: 1, model_id: record.id });
      //     }
      //   },
      //   {
      //     text: '复制',
      //     acl: {
      //       ability: ['salereq.edit']
      //     },
      //     pop: {
      //       title: '确认复制销售申请单吗?',
      //     },
      //     click: (item) => {
      //       this._salereqService.copySalereq(item.id).subscribe((res) => {
      //         if (res.code === 0) {
      //           this.reload();
      //           this._modalService.confirm({
      //             nzTitle: `<i>复制成功</i>`,
      //             nzContent: `<b>是否打开-#${res.data && res.data.id}?</b>`,
      //             nzBodyStyle: { padding: '32px 32px 24px' },
      //             nzOnCancel: () => { },
      //             nzOnOk: () => {
      //               this.router.navigate(['/marketing/salereq', res.data.id]);
      //             },
      //             nzOkText: '打开',
      //             nzCancelText: '返回列表',
      //           });
      //         }
      //       });
      //     },
      //   },
      //   {
      //     iif: (item) => item._auth.back,
      //     text: '退',
      //     pop: {
      //       title: '确认生成退货单吗?',
      //     },
      //     click: (item) => {
      //       this._salereqService.backSalereq(item.id).subscribe((res) => {
      //         if (res.code === 0) {
      //           this.reload();
      //           this._modalService.confirm({
      //             nzTitle: `<i>已成功生成退货单</i>`,
      //             nzContent: `<b>是否打开-#${res.data && res.data.id}?</b>`,
      //             nzBodyStyle: { padding: '32px 32px 24px' },
      //             nzOnCancel: () => { },
      //             nzOnOk: () => {
      //               this.router.navigate(['/marketing/salereq', res.data.id]);
      //             },
      //             nzOkText: '打开',
      //             nzCancelText: '返回列表',
      //           });
      //         }
      //       });
      //     },
      //   }
      // ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _aclService: ACLService,
    private _modalService: NzModalService,
    private _salereqService: SalereqService,
    private _logisticsManagementService: LogisticsManagementService,
    public fullSpinService: FullSpinService,
    private _message: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {

    // 根据权限过滤页签
    this.filterTabsByPermission();
    if (this._aclService.canAbility('salereq.return.index')) {
      this.getReturnCount();
    }
    this.dataSend.listen.pipe(debounceTime(2000)).subscribe((param) => {
      if (param.event === 'salereqReturnRes') {
        this.getReturnCount();
      }
    });
    //表格行样式处理
    this.STConfig.rowClassName = (item: any) => {
      const agreements = item.agreements || [];
      const isdisabled = agreements.some((ag: any) => {
        //判断借支协议时间临近15天
        return ag.provisional_at && Date.now() - new Date(ag.provisional_at).getTime() < 15 * 24 * 60 * 60 * 1000;
      });
      return isdisabled ? 'red' : '';
    };
    // 2023/10/25 后端提出不需要处理is_provisional类型 直接用返回数值
    //表格数据处理
    // this.resprocessCallback = (data: any[]) => {
    //   data.forEach(item => {
    //     const agreements = item.agreements || [];
    //     //判断是否存在借支协议
    //     item['is_provisional'] = agreements.some((ag: any) => {
    //       return ag.is_provisional == true;
    //     });
    //   })
    //   return data;
    // };

    this.uf_company_ids = (this.cacheService.getNone('companies') as any[]).filter(v => v.has_uf).map(m => m.value);
    this.dataSend.listen.pipe(debounceTime(2000)).subscribe((param) => {
      if (param.event === 'salereqRes') {
        this.st.reload();
      }
    });

    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  // 表格操作菜单配置
  tableActionMenusConfig: any = {
    edit: {
      text: '编辑',
      click: (record) => {
        this.modal.create(MarketingSalereqEditComponent,
          { record },
          {
            size: 'md',
            modalOptions: { nzClassName: 'modalFixedHeight' }
          }).subscribe(() => {
            // 通知电商订单列表更新
            this.dataSend.notify('eCommerceOrderRes');
            this.reload()
          });
      }
    },
    upload_attach: {
      text: '上传附件',
      click: (record) => {
        this.uploadFile(record.id, record.attach_files, () => this.reload()).subscribe(() => this.reload());
      }
    },
    copy: {
      text: '复制',
      pop: {
        title: '确认复制销售申请单吗?',
      },
      click: (item) => {
        this._salereqService.copySalereq(item.id).subscribe((res) => {
          if (res.code === 0) {
            this.reload();
            this.actionModalMsg(res.data.id, '已复制成功', res.data.messages, res.data.address);
          }
        });
      },
    },
    back: {
      text: '退',
      click: (item) => {
        this.exchange_user_id = item.creator.id
        this.userData = {
          id: item.creator.id,
          name: item.creator.name
        }
        this._modalService.confirm({
          nzTitle: '确认生成退货单吗',
          nzBodyStyle: {
            padding: '20px',
          },
          nzContent: this.backTpl,
          nzOnOk: () => {
            return this._salereqService.backSalereq(item.id, this.isBack, this.need_to_exchange, this.exchange_user_id).toPromise().then((res) => {
              if (res.code === 0) {
                this.reload();
                this.actionModalMsg(res.data.id, '已成功生成退货单', res.data.messages, res.data.address);
                this.isBack = 1
                this.need_to_exchange = 0
                this.exchange_user_id = null
                this.userData = {}
                return true;
              }
              return false;
            }).catch(() => {
              return false;
            });
          },
          nzOnCancel: () => {
            this.isBack = 1
            this.need_to_exchange = 0
            this.exchange_user_id = null
            this.userData = {}
          }
        });
      },
    },
    replenish: {
      text: '应急补发',
      pop: {
        title: '确定生成应急补发单吗？',
      },
      click: (record: any) => {
        this._salereqService.generateReplenish(record.id).subscribe((res) => {
          this.reload();
          this.actionModalMsg(res.data.id, '已成功生成应急补发单', res.data.messages, res.data.address);
        });
      }
    },
    // exchange: {
    //   text: '换货',
    //   click: (record: any) => {
    //     this._modalService.confirm({
    //       nzTitle: '确认生成换货单吗',
    //       nzBodyStyle: {
    //         padding: '20px',
    //       },
    //       nzContent: this.exchangeTpl,
    //       nzOnOk: () => {
    //         return this._salereqService.generateExchange(record.id, this.isExchange).toPromise().then((res) => {
    //           if (res.code === 0) {
    //             this.reload();
    //             this.actionModalMsg(res.data.id, '已成功生成换货单');
    //             return true;
    //           }
    //           return false;
    //         }).catch(() => {
    //           return false;
    //         });
    //       },
    //     });
    //   }
    // },
    exchange: {
      text: '换货',
      pop: {
        title: '确认生成换货单吗?',
      },
      click: (record: any) => {
        this._salereqService.generateExchange(record.id, 1).subscribe((res) => {
          if (res.code === 0) {
            this.reload();
            this.actionModalMsg(res.data.id, '生成成功', res.data.messages, res.data.address);
          }
        });
      },
    },
    print: {
      text: '打印',
      click: (record: any) => {
        this.print(record, { type: 1, model_id: record.id });
      }
    },
  };

  /**
   * 操作成功后模态框信息交互
   * @param {number} id 销售单ID
   * @param {string} title 模态框标题
   * @param {any} msgList 模态框内容
   */
  actionModalMsg(id: number, title, msgList, address: string): void {
    if (!id) return;
    let showMsg = ''
    if (msgList.length > 0) {
      let msg = msgList.join("</br>")
      showMsg = `<div><b>是否打开-#${id}?</b></div><p>${msg}</p></b><div><b class="red">收货地址：${address ? address : ''}</b></div>`
    } else {
      showMsg = `<b>是否打开-#${id}?</b><div><b class="red">收货地址：${address ? address : ''}</b></div>`
    }
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: showMsg,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/marketing/salereq', id]);
      },
      nzOkText: '打开',
      nzCancelText: '返回列表',
    });
  }

  /**
   * 根据权限来设置操作菜单
   * 场景: 每个用户表格操作按钮权限都是一样的, 视觉上权限菜单只有三个不显示更多
   * @param {any} row 行数据
   */
  setOperateMenus(row: any): any[] {
    let actionsMenus: any[] = [];
    let menuKeys = Object.keys(this.tableActionMenusConfig).filter(k => row._auth[k]);
    menuKeys.forEach((key) => {
      if (Array.isArray(this.tableActionMenusConfig[key])) {
        this.tableActionMenusConfig[key].forEach((item) => {
          actionsMenus.push(item);
        });
      } else {
        actionsMenus.push(this.tableActionMenusConfig[key]);
      }
    });
    return actionsMenus;
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(MarketingSalereqEditComponent, { i: { id: 0 } }, { size: 'md', modalOptions: { nzClassName: 'modalFixedHeight' } })
      .subscribe((id) => {
        if (id) {
          this.reload();
          // 通知电商订单列表更新
          this.dataSend.notify('eCommerceOrderRes');
          this.router.navigate(['/marketing/salereq', id]);
        }
      });
  }

  /**
   * 所选行中是否包含未发货行
   * @returns {boolean}
   */
  get isIncludesNoFh(): boolean {
    return this.selectedRows.some(s => s.state === 0) || this.selectedRows.some(s => s.has_express_label === 1);
  }

  // /** 标签权限控制 */
  // get canXsjlAcl(): boolean {
  //   return this._aclService.can({ role: ['xsjl'] });
  // }

  /** 生成物流标签权限 */
  get generateExpressLabelAuth(): boolean {
    return this.selectedRows.every(v => v._auth.gen_express_label);
  }

  /** 生成物流标签 */
  generateLogisticsTags(): void {
    this.modal
      .createStatic(LogisticsManagementLogisticsTagsEditComponent, { i: { id: 0, sale_requests: this.selectedRows } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 上传附件
   * @param {number} pkid 对应记录ID
   * @param {string[]} files 附件地址
   * @param {FUnction} removeCallback 删除附件成功后的回调
   * @param {Function} callback 关闭模态框的回调
   * @returns {boolean} 成功返回true
   */
  uploadFile(pkid: number, files: string[], removeCallback?: Function, callback?: Function): Observable<boolean> {
    const f = transformUploadFile(files);
    return this.modal
      .createStatic(AttachUploadComponent,
        {
          pkid: pkid,
          opid: '70002',
          fileLists: f/*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: removeCallback,
        }, {
        size: 'md', modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          }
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

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 4, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /**
   * 打印
   * @param {data} data 模型数据
   * @param {type: number, model_id: number} printParams type 类型 1：销售申请单 model_id 数据模型的ID
   */
  print(data: any, printParams: { type: number, model_id: number }): void {
    this.modal.createStatic(PrintComponent, { record: data, printParams: printParams }, {
      size: 'md',
      modalOptions: { nzTitle: `打印-销售申请单: #${data.id}-${data && data.customer && data.customer.name}` }
    }).subscribe();
  }

  /**
   * 发货单同步
   * @param {number} id 主单ID
   * @param {Function} callback 同步成功回调
   */
  syncFhd(id: number, callback?: Function): void {
    this.fullSpinService.createOpen();
    this._salereqService.syncFhd(id).subscribe((res) => {
      if (res.code === 0) {
        this.st.reload();
        if (typeof callback === 'function') {
          callback();
        }
      }
    },
      () => {
        this.fullSpinService.close();
      },
      () => {
        this.fullSpinService.close();
      });
  }

  /** 销售申请修改流程和发货状态 */
  editFlowState(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal.createStatic(MarketingSalereqEditFlowStateComponent, { i: { ids: ids } }, { size: 400 }).subscribe(() => this.reload());
  }

  /** 禁用跟ERP对接的所属公司的数据行 */
  get disabledUFCompanyBindRowData(): boolean {
    return !this.selectedRows.length || this.selectedRows.filter(v => this.uf_company_ids.includes(v.sys_company.id)).length > 0;
  }

  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/marketing/salereq', data.id], { queryParams: this.exportParams });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  /** 标签页选择 */
  tabSelect(event: any): void {
    setTimeout(() => {
      this.currentTabAbility = event.ability
    }, 100);
  }

  /** 获取待退货标签显示名称 */
  getTabName(tab: any): string {
    if (tab.ability === 'salereq.return.index') {
      return `${tab.name}(${this.returnCount})`
    }
    return tab.name;
  }

  // 是否需收货
  changeIsBack(value) {
    if (value == 1) {
      this.need_to_exchange = 0
    } else {
      this.need_to_exchange = 1
    }
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '出库监管码',
        name: 'files[]',
        multiple: true,
        extraContentTpl: this.uploadTpl,
        tempUrl: '/sales_behavior/batch_sale_record/pc/tpl',
        fileName: '出库监管码模板',
        url: `/sales_behavior/batch_sale_record/pc/import`,
        uploadParams: { sys_company_id: () => this.sys_company_id }
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }

  /**
   * 根据权限过滤页签
   */
  filterTabsByPermission(): void {
    this.tabs = this.tabs.filter(tab => {
      return this._aclService.canAbility(tab.ability);
    });
    //判断只有salereq.index' 没有salereq.return.index' 所有页签权限
    if (this.tabs.length === 1 && this.tabs[0].ability === 'salereq.index') {
      this.hideAllTabs = true
    }

  }

  /** 获取待退货数量 */
  getReturnCount(): void {
    this._salereqService.getSaleRequestReturnCount().subscribe((res) => {
      if (res.code === 0) {
        this.returnCount = res.un_process_count;
      }
    })
  }

  /** 修改商业入库地址 */
  editWarehouseAddress(): void {
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(MarketingSalereqEditWarehouseAddressComponent, { i: { ids: ids } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 打印销售单 */
  printSales(): void {
    let ids = this.getRowCheckIds();
    this.fullSpinService.createOpen();
    this._logisticsManagementService.getFhdListForPrint(ids).subscribe((res) => {
      if (res.code === 0) {
        let saleRequestList = res.data || [];
        this.modal.createStatic(LogisticsTagsPrint, {
          extraData: [],
          saleRequestList: saleRequestList,
          isPrintFhd: true,
          isPrintLabel: false,
          printParams: {
            type: 1,
            model_id: ids
          }
        }, {
          size: 800,
          modalOptions: { nzTitle: `批量打印-发货单` }
        }).subscribe(() => this.st.reload());
      }
    });
    this.fullSpinService.close();
  }

  /** 打印销售单权限 */
  get printSalesAuth(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.filter(v => v.sys_company_id !== 1 && v.sys_company_id !== 35).length === 0;
  }
}
