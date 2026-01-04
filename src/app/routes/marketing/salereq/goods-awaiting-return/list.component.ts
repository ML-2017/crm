import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalService } from 'ng-zorro-antd';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SalereqService } from '../../../../service/salereq.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { userConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-marketing-salereq-goods-awaiting-return-list',
  templateUrl: './list.component.html',
})
export class MarketingSalereqGoodsAwaitingReturnListComponent extends TableBasis implements OnInit {
  url: string = '/sale_request/return/list';
  exportUrl: string = '/sale_request/return/export';
  /** 区域经理id */
  exchange_user_id: any = null
  /** 区域经理数据 */
  userData: any = {};
  /** 区域经理 */
  userConfig: selectModal = userConfig({});
  /** 是否生成退货单 */
  isBack: number = 1;
  /** 是否生成空换单 */
  need_to_exchange: number = 0;
  /** 获取退货单模板 */
  @ViewChild('backTpl', { static: true }) backTpl: TemplateRef<any>;
  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请ID',
        ui: { placeholder: '请输入销售申请ID' }
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: { widget: 'select', allowClear: true, placeholder: '请选择所属公司' },
      },
      customer_name: {
        type: 'string',
        title: '客户',
        ui: { placeholder: '请输入客户' }
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      oa_flow_no: {
        type: 'string',
        title: 'OA流水号',
        ui: { placeholder: '请输入OA流水号' }
      },
      status: {
        type: 'string',
        title: '状态',
        enum: this.cacheService.getNone('ddl')['SALEQURESTRETURN.HANDLE_STATUS'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择状态' },
      },
    }
  };

  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: '销售申请ID',
      sort: {},
      index: 'sale_request_id',
      width: '130px',
      type: 'link',
      fixed: 'left',
      filter: { type: 'keyword', key: 'sale_request_id' },
      click: (record: STData) => {
        this.router.navigate(['/marketing/salereq', record.sale_request_id]);
      }
    },
    {
      title: '所属公司', index: 'sys_company_name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '客户', render: 'customer', filter: { type: 'keyword', key: 'customer_name' }
    },
    {
      title: '配送公司', index: 'delivery_company_name', filter: { type: 'keyword', key: 'delivery_company_name' }
    },
    { title: 'OA流水号', index: 'oa_flow_no', filter: { type: 'keyword', key: 'oa_flow_no' } },
    {
      title: '处理状态', index: 'status_txt',
      filter: {
        key: 'status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALEQURESTRETURN.HANDLE_STATUS'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '退货单号', index: 'back_sale_request_id',
      type: 'link',
      fixed: 'left',
      click: (record: STData) => {
        this.router.navigate(['/marketing/salereq', record.back_sale_request_id]);
      }
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '标记已处理',
          type: 'link',
          pop: {
            title: '确认要标记已处理吗？',
          },
          acl: {
            ability: ['salereq.return.mark']
          },
          iif: item => item._auth.mark,
          click: record => {
            this._salereqService.markProcessed([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
                this.dataSend.notify('salereqReturnRes');
              }
            });
          },
        },
        {
          text: '退',
          type: 'link',
          iif: item => item._auth.back,
          acl: {
            ability: ['salereq.return.back']
          },
          click: (item) => {
            this.exchange_user_id = item.sale_request_creator_id
            this.userData = {
              id: item.sale_request_creator_id,
              name: item.sale_request_creator_name
            }
            this.nzModal.confirm({
              nzTitle: '确认生成退货单吗',
              nzBodyStyle: {
                padding: '20px',
              },
              nzContent: this.backTpl,
              nzOnOk: () => {
                return this._salereqService.backReturn(item.id, this.isBack, this.need_to_exchange, this.exchange_user_id).toPromise().then((res) => {
                  if (res.code === 0) {
                    console.log(res.data);
                    this.reload();
                    this.actionModalMsg(res.data.id, '已成功生成退货单', res.data.messages);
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
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private nzModal: NzModalService,
    private _salereqService: SalereqService) {
    super(_injector);
  }

  ngOnInit(): void { }

  // 标记已处理
  markProcessed(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.markProcessed(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
        this.dataSend.notify('salereqReturnRes');
      }
    });
  }

  /**
 * 操作成功后模态框信息交互
 * @param {number} id 销售单ID
 * @param {string} title 模态框标题
 * @param {any} msgList 模态框内容
 */
  actionModalMsg(id: number, title, msgList): void {
    console.log(id, title, msgList);
    if (!id) return;
    let showMsg = ''
    if (msgList.length > 0) {
      let msg = msgList.join("</br>")
      showMsg = `<div><b>是否打开-#${id}?</b></div><p>${msg}</p>`
    } else {
      showMsg = `<b>是否打开-#${id}?</b>`
    }
    this.nzModal.confirm({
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

}
