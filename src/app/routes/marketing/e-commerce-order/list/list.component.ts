import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { debounceTime } from 'rxjs/operators';
import { NzModalService, NzMessageService } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-marketing-e-commerce-order',
  templateUrl: './list.component.html',
  styles: [
    `
      .color-000 {
        color: #000;
      }
    `
  ]
})
export class MarketingEcommerceOrderComponent extends TableBasis implements OnInit {
  url: string = '/ysbang/list';
  exportUrl: string = '/ysbang/export';
  @ViewChild('logisticTrackTpl', { static: true }) logisticTrackTpl: TemplateRef<any>;
  logisticTrackList: any[] = [];
  searchSchema: SFSchema = {
    properties: {
      create_date_from: {
        type: 'string',
        title: '创建日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' },
      },
      create_date_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      order_id: {
        type: 'string',
        title: '订单号',
        ui: {
          placeholder: '请输入订单号',
        },
      },
      provider_name: {
        type: 'string',
        title: '店铺名称',
        ui: {
          placeholder: '请输入店铺名称',
        },
      },
      drugstore_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      recv_phone: {
        type: 'string',
        title: '收货人电话',
        ui: {
          placeholder: '请输入收货人电话',
        },
      },
      app_name: {
        type: 'string',
        title: '货品信息',
        ui: {
          placeholder: '请输入货品信息',
        },
      },
      status: {
        type: 'string',
        title: '状态',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择状态'
        },
        enum: this.cacheService.getNone('ddl')['YSBANG_ORDER_STATUS'],
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        },
      },
      flow_status: {
        type: 'string',
        title: '销售申请单状态',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择销售申请单状态',
        },
      },
      is_return: {
        type: 'string',
        title: '退款状态',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择退款状态'
        },
        enum: [
          { label: '已退款', value: 1 },
          { label: '未退款', value: 0 },
        ],
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    { title: '订单号', index: 'order_id' },
    {
      title: '退款状态', index: 'is_return_txt', render: 'is_return_txt',
      filter: {
        key: 'is_return',
        menus: [
          { text: '已退款', value: 1 },
          { text: '未退款', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '店铺名称', index: 'order_data.providerName',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '客户', index: 'order_data.drugstoreName' },
    { title: '类型', index: 'company.class_name' },
    { title: '收货人', index: 'receiver_name' },
    { title: '收货人电话', index: 'receiver_phone' },
    { title: '收货地址', render: 'address' },
    { title: '货品信息', render: 'appName' },
    { title: '数量', render: 'newQty' },
    { title: '单价', render: 'price' },
    { title: '金额', render: 'newAmount' },
    {
      title: '发货件数', index: 'total_packages',
      filter: {
        key: 'package_filter_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['YSBANG_ORDER.PACKAGE_FILTER_TYPE'], 'label', 'value'),
        multiple: false,
      },
    }, //发货件数
    {
      title: '状态', index: 'status_name', render: 'status',
      filter: {
        key: 'status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['YSBANG_ORDER_STATUS'], 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '销售申请单号', index: 'sale_request_id',
      type: 'link',
      filter: {
        type: 'keyword',
        key: 'sale_request_id',
      },
      click: item => {
        this.router.navigate([
          '/marketing/salereq',
          this.deepGet(item, 'sale_request_id'),
        ]);
      },
    },
    {
      title: '销售申请单状态',
      index: 'flow_status_name',
      filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'], 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '原因',
      render: 'reason'
    },
    { title: '物流订单号', index: 'logistic_order_no' },
    { title: '下单时间', index: 'logistic_create_time' },
    { title: '物流公司编码', index: 'logistic_code' },
    { title: '物流名称', index: 'logistic_name' },
    { title: '运单号', render: 'logistic_bill_no' },
    { title: '发货时间', index: 'logistic_delivery_time' },
    { title: '商品数量', index: 'logistic_goods_num' },
    // {
    //   title: '打印次数', index: 'logistic_print_times',
    //   filter: {
    //     key: 'has_logistic_print_times',
    //     menus: [
    //       { text: '有', value: 1, },
    //       { text: '无', value: 0 },
    //     ],
    //     multiple: false,
    //   }
    // },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      acl: {
        ability: ['ysbang.generate-order']
      },
      buttons: [
        {
          iif: (item) => item.status === 0,
          text: '生成销售申请单',
          pop: {
            title: '是否生成销售申请单？',
          },
          click: (record) => {
            // 判断是否退款 is_return 1已退款 2 未退款
            if (record.is_return === 1) {
              this._modalService.confirm({
                nzTitle: '<i>系统提示</i>',
                nzContent: `<b>订单号<span class="red">${record.order_id}</span>有退款，是否要生成销售申请单？</b>`,
                nzOnOk: () => {
                  this._salereqService.ysbangPlaceOrder([record.id]).subscribe((res) => {
                    if (res.code === 0 || res.code === 10002) {
                      this.st.reload();
                    }
                  });
                }
              });
            } else {
              this._salereqService.ysbangPlaceOrder([record.id]).subscribe((res) => {
                if (res.code === 0 || res.code === 10002) {
                  this.st.reload();
                }
              });
            }
          }
        },
      ]
    }
  ];

  constructor(
    private _salereqService: SalereqService,
    private _injector: Injector,
    private _modalService: NzModalService,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.dataSend.listen.pipe(debounceTime(2000)).subscribe((param) => {
      if (param.event === 'eCommerceOrderRes') {
        this.st.reload();
      }
    });
  }

  /** 新增 */
  add() {
    const ids: number[] = this.getRowCheckIds();
    //拿到is_return === 1的数组中的order_id数组
    const isReturn1Ids = this.selectedRows.filter(v => v.is_return === 1).map(v => v.order_id);
    if (isReturn1Ids.length > 0) {
      this._modalService.confirm({
        nzTitle: '<i>系统提示</i>',
        nzContent: `<b>订单号<span class="red">${isReturn1Ids.join(',')}</span>有退款，是否要生成销售申请单？</b>`,
        nzOnOk: () => {
          this._salereqService.ysbangPlaceOrder(ids).subscribe(res => {
            if (res.code === 0 || res.code === 10002) {
              this.reload();
            }
          });
        }
      });
    } else {
      this._salereqService.ysbangPlaceOrder(ids).subscribe(res => {
        if (res.code === 0 || res.code === 10002) {
          this.reload();
        }
      });
    }
  }

  /** 生成物流单 */
  addLogistics() {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.ysbangPlaceLogistic(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 判断是否能生成 */
  get isCanAdd(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(v => (v.status == 0));
  }

  /** 判断是否能生成物流单 */
  get isCanAddLogistics(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(v => (v._auth.can_select));
  }

  /** 获取物流信息 */
  getLogisticBillNo(id: number) {
    this._salereqService.ysbangGetTrackInfo(id).subscribe(res => {
      if (res.code === 0) {
        if (res.data.track_list.length <= 0) {
          this._message.error('暂无物流轨迹');
          return;
        }
        this.logisticTrackList = res.data.track_list.reverse();
        this._modalService.confirm({
          nzTitle: '物流轨迹',
          nzIconType: 'car',
          nzWidth: 800,
          nzBodyStyle: {
            padding: '20px',
          },
          nzContent: this.logisticTrackTpl,
          nzOkText: '关闭',
          nzCancelText: null,
          nzOnOk: () => { },
          nzOnCancel: () => { },
        });
      }
    });
  }

  /** 取消发货 */
  cancelLogistics() {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.ysbangCancelOrder(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 获取面单并打印 */
  // printLogistics() {
  //   const ids: number[] = this.getRowCheckIds();
  // }

  // /** 删除物流 */
  // deleteLogistics() {
  //   const ids: number[] = this.getRowCheckIds();
  // }
}
