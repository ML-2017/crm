import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { ObtainService } from '../../../../service/obtain.service';
import { NzMessageService } from 'ng-zorro-antd';
import { filterSysCompany } from '../../../../utils/utils';
import { _HttpClient } from '@delon/theme';
import { filterObjEmpty } from '../../../../utils/utils-function';

@Component({
  selector: 'app-fleeing-goods-register-list',
  templateUrl: './list.component.html',
})
export class FleeingGoodsRegisterListComponent extends TableBasis implements OnInit {
  /** 加载动画 */
  loading: boolean;
  url: string = '/fleeing-goods/handle/dtl/register';
  exportUrl: string = '/fleeing-goods/handle/dtl/register/export';
  params: any = {};
  /** 表格数据 */
  data = [];
  /** 总页数 */
  total: number = 0;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 15;
  /** 当前页码 */
  pageIndex = 1;
  /** 导出参数 */
  exportParams: any = null;
  /** 每页显示数量 */
  pageSize = 15;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '申请ID',
        ui: { placeholder: '请填写申请ID' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请填写货品名称' },
      },
      gonds_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请填写货品规格' },
      },
      batch_no: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请填写批号' },
      },
      s_batch_no: {
        type: 'string',
        title: '箱码',
        ui: { placeholder: '请填写箱码' },
      },
      box_code: {
        type: 'string',
        title: '盒码',
        ui: { placeholder: '请填写盒码' },
      },
      unactive_customer_name: {
        type: 'string',
        title: '被窜货业务员',
        ui: { placeholder: '请填写被窜货业务员' },
      },
      unactive_delivery_company_name: {
        type: 'string',
        title: '被窜货商业公司',
        ui: { placeholder: '请填写被窜货商业公司' },
      },
      unactive_user_name: {
        type: 'string',
        title: '被窜区域经理',
        ui: { placeholder: '请填写被窜区域经理' },
      },
      'unactive_dept_id[]': {
        type: 'string',
        title: '被窜部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: false,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      customer_name: {
        type: 'string',
        title: '窜货业务员',
        ui: { placeholder: '请填写窜货业务员' },
      },
      delivery_company_name: {
        type: 'string',
        title: '窜货商业公司',
        ui: { placeholder: '请填写窜货商业公司' },
      },
      user_name: {
        type: 'string',
        title: '窜货区域经理',
        ui: { placeholder: '请填写窜货区域经理' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '窜货部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: false,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      register_at_from: {
        type: 'string',
        title: '窜货登记时间',
        ui: {
          widget: 'date',
          end: 'register_at_to',
          format: 'YYYY-MM-DD',
        }
      },
      register_at_to: {
        type: 'string',
        title: '窜货登记时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    },
  };
  /** 表格栏目字段定义 */
  tableColumn: any[] = [
    { title: '编号', index: 'handle_id' },
    { title: '年度', index: 'fleeing_goods_handle.year' },
    { title: '季度', index: 'fleeing_goods_handle.quarter' },
    { title: '来源', index: 'fleeing_goods_handle.source_type_text' },
    { title: '登记日期', index: 'fleeing_goods_handle.register_at' },
    { title: '发货日期', index: 'ddate' },

    { title: '窜货业务员', index: 'fleeing_goods_handle.customer.name' },
    { title: '窜货省份', index: 'fleeing_goods_handle.province' },
    { title: '区域经理', index: 'fleeing_goods_handle.user.name' },
    { title: '产品线经理', index: 'fleeing_goods_handle.product_manager.name' },
    { title: '办事处主任', index: 'fleeing_goods_handle.office_director.name' },
    { title: '片区经理', index: 'fleeing_goods_handle.area_manager.name' },
    { title: '协议区域', index: 'fleeing_goods_handle.agreement_area' },
    { title: '办事处', index: 'fleeing_goods_handle.user.dept_name' },
    { title: '产品', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '批号', index: 'batch_no' },
    { title: '箱码', index: 's_batch_no' },
    { title: '盒码', index: 'box_code' },
    { title: '价格', index: 'deal_price' },

    { title: '被窜省份/地区', index: 'unactive_area' },
    { title: '购买窜货的终端(商业名称)', index: 'delivery_company_purchase' },
    { title: '购货售价', index: 'sale_price' },
    { title: '影响到的终端或医院', index: 'delivery_company_effect' },
    { title: '发货单号', index: 'sale_request_id' },
    { title: '被窜业务员', index: 'fleeing_goods_handle.unactive_customer.name' },
    { title: '区域经理', index: 'fleeing_goods_handle.unactive_user.name' },
    { title: '产品线经理', index: 'fleeing_goods_handle.unactive_product_manager.name' },
    { title: '办事处主任', index: 'fleeing_goods_handle.unactive_office_director.name' },
    { title: '片区经理', index: 'fleeing_goods_handle.unactive_area_manager.name' },
    { title: '协议区域', index: 'fleeing_goods_handle.unactive_accord_area' },
    { title: '办事处', index: 'fleeing_goods_handle.user.dept_name' },
    { title: '发现日期', index: 'fleeing_goods_handle.find_at' },
    { title: '是否处理', index: 'fleeing_goods_handle.is_handle_text' },
    { title: '曾经处理', index: 'is_handle_once_text' },

    { title: '处理结果', index: 'fleeing_goods_handle.handle_result' },
    { title: '处罚金额', index: 'penalty_amount' },
    { title: '凭证费用', index: 'voucher_fee' },
    { title: '合计', index: 'penalty_amount_and_voucher_fee' },

    { title: '窜货方（-）', index: 'fenzhi_score_divide_amount' },
    { title: '被窜方（+）', index: 'fenzhi_unactive_score_divide_amount' },
    { title: '窜货方（-）', index: 'jine_score_divide_amount' },
    { title: '被窜货方（+）', index: 'jine_unactive_score_divide_amount' },

    { title: '是否计被窜方管理层业绩', index: 'fleeing_goods_handle.calc_unactive_performance_text' },
    { title: '窜货完结日期', index: 'fleeing_goods_handle.finish_at' },
    { title: '被窜完结日期', index: 'fleeing_goods_handle.unactive_finish_at' },
    { title: '是否交保证金', index: 'fleeing_goods_handle.guarantee_amount' },
    { title: '窜货超出时间', index: 'fleeing_goods_handle.exceed_at' },
    { title: '被窜超出时间', index: 'fleeing_goods_handle.unactive_exceed_at' },
    { title: '窜货扣款制度', index: 'deduction_rule' },
    { title: '窜货件数', index: 'ch_iquantity' },
    { title: '窜货分类', index: 'fleeing_goods_handle.category_text' },
    { title: '备注', index: 'fleeing_goods_handle.remark' },
    { title: '窜货原因分析及杜绝措施', index: 'fleeing_goods_handle.analysis_remark' },
    { title: '窜货公司', index: 'fleeing_goods_handle.delivery_company.name' },
  ];
  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService,
    private http: _HttpClient,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getData()
  }

  getData(): this {
    this.exportParams = this.params
    this.loading = true;
    this.http.get(this.url, this.params).subscribe((res) => {
      this.loading = false;
      if (res.code === 0) {
        res.data.forEach(ele => {
          ele.phxh = `${ele.batch_no}-${ele.s_batch_no}`
        });
        this.total = res.count
        this.data = res.data;
      }
    });
    return this;
  }
  // text搜索
  inputSearch(item) {
    if (item.type == "search") {
      this.params.keyword = item.value
    } else if (item.type == "clear") {
      delete this.params.keyword
    } else if (item.type == "clearAdvanced") {
      this.params = {}
      this.params.sys_company_id = this.userBindSysCompany[0].id
    }
    this.pi = 1;
    this.params.pi = 1
    this.getData()
  }

  /**
  * 高级查询回调
  * @param {any} value 查询参数
  */
  searchCallback(value: any): void {
    this.params = {}
    this.params = { ...this.params, ...filterObjEmpty(value) }
    this.pi = 1;
    this.params.pi = 1
    this.getData()
  }

  changePageIndex(pageIndex) {
    this.pi = pageIndex;
    this.params.pi = pageIndex
    this.getData();
  }
  changePageSize(pageSize) {
    this.ps = pageSize;
    this.params.ps = pageSize;
    this.getData();
  }
}
