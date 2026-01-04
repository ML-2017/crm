import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { CommonService } from '../../../../service/common.service';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { FlowService } from '../../../../service/flow.service';
import { STColumn, STData, STComponent } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { deepGet } from '@delon/util';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { SFSchemaEnumType } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { NzMessageService } from 'ng-zorro-antd';
import { excludingCurrentUsersConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
@Component({
  selector: 'app-marketing-salerecord-view',
  templateUrl: './business-transfer.component.html',
  styleUrls: ['./business-transfer.component.less'],
})
export class MarketingSalerecordTransferComponent extends ViewBasis
  implements OnInit {
  record: any = {};
  i: any;
  payee: any;
  reference: any;
  deepGet: (
    obj: any,
    path: string | string[] | null | undefined,
  ) => any = deepGet;
  /** 变更项是否显示 */
  isChangeVisible: boolean = false;
  sale_record_payee_ids = [];
  referenceIds = [];
  @ViewChild('st', { static: false }) st: STComponent;
  @ViewChild('payee_st', { static: false }) payee_st: STComponent;
  excludingCurrentUsersConfig: selectModal = excludingCurrentUsersConfig({
    params: {},
  });
  /** 接收人ID*/
  current_user_id = null;
  /** 接收人部门id */
  current_dept_id = null;
  /** 推广人数据 */
  promoterData = {
    id: null,
    name: null,
    mobile: null,
  };
  isLoading = false;
  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _saleRecordService: SaleRecordService,
    private nzModal: NzModalRef,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门', index: 'dept.name' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '业务员', index: 'customer_name', render: 'customer' },
    { title: '省份', index: 'province.name', render: 'province' },
    { title: '地区', index: 'city.name', render: 'city' },
    { title: '老客户', index: 'is_old', render: 'is_old' },
    { title: '是否需流向', index: 'need_flow', render: 'need_flow' },
    {
      title: '客户类型',
      index: 'customer_type_name',
      render: 'customer_type_name',
    },
    {
      title: '客户模式',
      index: 'customer_pattern_name',
      render: 'customer_pattern_name',
    },
    { title: '销售级别', index: 'sale_level_name', render: 'sale_level_name' },
    { title: '备案日期', index: 'record_date', render: 'record_date' },
    { title: '区域经理', index: 'creator.name' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 收款人 */
  payeeColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      width: '60px',
      fixed: 'left',
    },
    { title: '收款人名', index: 'name', render: 'name', width: '100px' },
    { title: '审批时间', index: 'promoter_cmaf.app_date' },
    { title: '是否公司', index: 'is_company', type: 'yn', yn: { truth: 1 } },
    { title: '类型', index: 'type_name' },
    { title: '开户所在地', render: 'district' },
    {
      title: '开户行',
      index: 'bank_deposit',
      render: 'bank_deposit',
      width: '200px',
    },
    {
      title: '银行账号',
      index: 'bank_account',
      render: 'bank_account',
      width: '200px',
    },
    {
      title: '身份证号',
      index: 'id_card_no',
      render: 'id_card_no',
      width: '200px',
    },
    { title: '备注', index: 'memo', render: 'memo', width: '160px' },
  ];

  /** 备案表明细 */
  referenceColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      format: item => {
        return item.status == 0
          ? `${item.id}<span class="red ml-xs">废</span>`
          : `${item.id}`;
      },
    },
    {
      title: '配送公司',
      index: 'delivery_company_name',
      render: 'delivery_company_name',
      renderTitle: 'delivery_conpany',
    },
    {
      title: '终端',
      index: 'terminals',
      render: 'terminals',
      renderTitle: 'terminalTitle',
    },
    {
      title: '货品',
      index: 'goods.name',
      render: 'goods_name',
      renderTitle: 'goods_name',
    },
    { title: '规格', index: 'goods.type', render: 'goods_type' },
    { title: '中标价', index: 'bid_price' },
    { title: '出票价', index: 'ticket_price' },
    { title: '与客户JS价', index: 'deal_price' },
    { title: '一级推广供价', index: 'price_1' },
  ];

  ngOnInit(): void {
    this.excludingCurrentUsersConfig.params = {
      dept_id: this.record.creator_dept_id,
      user_id: this.record.creator_id,
    }
    this.STConfig.rowClassName = (record: STData, index) => {
      if (index % 2 === 0) {
        return deepGet(record._change, 'new') == 1
          ? deepGet(record, 'status') == 0
            ? 'disabled-tr-row new'
            : 'new'
          : deepGet(record, 'status') == 0
            ? 'disabled-tr-row'
            : '';
      } else {
        return deepGet(record._change, 'new') == 1
          ? deepGet(record, 'status') == 0
            ? 'disabled-tr-row new even'
            : 'new even'
          : deepGet(record, 'status') == 0
            ? 'disabled-tr-row even'
            : 'even';
      }
    };
    this.initHttpRequest();
  }

  /** 刷新数据 */
  refresh(): void {
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void { }

  /** 下一条 */
  next(): void { }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.payee = `/sale_record/payee/list?sale_record_id=${this.record.id}`;
    this.reference = `/sale_record/dtl/list?sale_record_id=${this.record.id}`;
    // 查看
    this.i = await this._saleRecordService
      .view(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      })
      .catch(error => console.error(error));
  }

  save() {
    let sale_record_dtl_ids = [];
    this.referenceIds.forEach(ele => {
      this.st._data.forEach(element => {
        if (ele == element.id) {
          sale_record_dtl_ids.push({
            id: element.id,
            sale_record_terminal_ids: this.getSaleRecordDtlIds(
              element.hy_terminals,
            ),
            specific_terminal: element.specific_terminal,
          });
        }
      });
    });
    let msg = '';
    if (!this.current_user_id) msg = '请选择接收人';
    if (sale_record_dtl_ids.length <= 0) msg = '请选择备案细单';
    sale_record_dtl_ids.forEach(element => {
      if (element.specific_terminal === 1) {
        if (element.sale_record_terminal_ids.length <= 0)
          msg = '请选择细单对应终端';
      }
    });
    if (!this.promoterData.id) msg = '接收人名下推广人（姓名、手机）不存在，请接收人创建推广人后再转移';
    if (msg) {
      this.msg.info(msg);
      return;
    }
    let params = {
      user_id: this.current_user_id,
      dept_id: this.current_dept_id,
      contact_id: this.promoterData.id,
      sale_record_id: this.i.id,
      sale_record_payee_ids: this.sale_record_payee_ids,
      sale_record_dtl_ids: sale_record_dtl_ids,
    };
    this._saleRecordService.businessTransfer(params).subscribe(res => {
      if (res.code === 0) {
        this.isLoading = false;
        this.nzModal.destroy(true);
      }
    });
  }

  close() {
    this.nzModal.destroy();
  }
  checkboxChange1(e) {
    if (e.checkbox && e.checkbox.length > 0) {
      this.referenceIds = [];
      e.checkbox.forEach(ele => {
        this.referenceIds.push(ele.id);
      });
    } else if (e.checkbox && e.checkbox.length <= 0) {
      this.referenceIds = [];
    }
  }
  checkboxChange(e) {
    if (e.checkbox && e.checkbox.length > 0) {
      this.sale_record_payee_ids = [];
      e.checkbox.forEach(ele => {
        this.sale_record_payee_ids.push(ele.id);
      });
    } else if (e.checkbox && e.checkbox.length <= 0) {
      this.sale_record_payee_ids = [];
    }
  }
  /** 处理细表终端ID集合 */
  getSaleRecordDtlIds(item) {
    let ids = [];
    item.forEach(ele => {
      if (ele.check) {
        ids.push(ele.id);
      }
    });
    return ids;
  }
  checkAll(type, list) {
    if (type) {
      list.forEach(ele => {
        ele.check = true;
      });
    } else {
      list.forEach(ele => {
        ele.check = false;
      });
    }
  }
  //接收人选择回调
  currentUsersChange(item) {
    if (item.length > 0) {
      this.current_dept_id = item[0].dept_id;
      this.current_user_id = item[0].id;
      //获取id 调接口
      let params = {
        user_id: item[0].id,
        promoter_name: this.i.promoter ? this.i.promoter.name : '',
        promoter_mobile: this.i.promoter_mobile,
      };
      this._saleRecordService.getContactsByUserCustomer(params).subscribe(res => {
        if (res.code === 0) {
          if (res.data && res.data.id) {
            this.promoterData = res.data;
          }
        }
      });
    } else {
      this.current_dept_id = null;
      this.current_user_id = null;
    }

  }
}
