import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { format } from 'date-fns';
import { TableBasis } from '../../../table-basis';
import { SalereqSynthesizePrint } from '../../../../shared/prints-tpl/salereq-synthesize/salereq-synthesize.print';
@Component({
  selector: 'app-discount-apply-list',
  templateUrl: './list.component.html',
})
export class InquireLogisticsListComponent extends TableBasis implements OnInit {
  /** id */
  url: string = '/wld/list';
  exportUrl: string = '/wld/export';
  nowTime: any;
  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      fhd_code: {
        type: 'string',
        title: 'ERP发货单号',
        ui: { placeholder: '请输入ERP发货单号' },
      },
      fhd_ddate: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      customer_name: {
        type: 'string',
        title: '业务员名称',
        ui: { placeholder: '请输入业务员名称' },
      },
      sendto_name: {
        type: 'string',
        title: '配送公司名称',
        ui: { placeholder: '请输入配送公司名称' },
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      wld_company: {
        type: 'string',
        title: '物流名称',
        ui: { placeholder: '请输入物流名称' },
      },
      wld_code: {
        type: 'string',
        title: '物流单号',
        ui: { placeholder: '请输入物流单号' },
      },
      is_arrival: {
        type: 'string',
        title: '签收状态',
        enum: [
          { label: '已签收', value: 'Y' },
          { label: '未签收', value: 'N' },
        ],
        ui: {
          placeholder: '请选择签收状态',
          widget: 'select',
          allowClear: true,
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', type: 'checkbox', fixed: 'left' },
    {
      title: '所属公司',
      index: 'sale_request.sys_company',
    },
    {
      title: '销售申请单号',
      index: 'sale_request_id',
      render: 'sale_request_id',
    },
    {
      title: 'ERP发货单号',
      index: 'fhd_cdlcode',
    },
    {
      title: '发货日期',
      index: 'fhd_ddate',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
    },
    {
      title: '业务员',
      index: 'sale_request.customer_name',
      render: 'customer_name',
    },
    {
      title: '配送公司',
      index: 'sale_request.delivery_company_name',
      render: 'delivery_company_name',
    },
    {
      title: '部门',
      index: 'sale_request.dept_name',
      render: 'dept_name',
    },
    {
      title: '区域经理',
      index: 'sale_request.user_name',
      render: 'user_name',
    },
    {
      title: '物流公司名称',
      index: 'wld_company',
    },
    {
      title: '物流单号',
      index: 'wld_code',
      render: 'wld_code'
    },
    {
      title: '签收状态',
      index: 'sign_status_text',
    },

    {
      title: '签收时间',
      index: 'sign_time',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
    }
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    const now = new Date();
    const nowStr = format(now, 'YYYY-MM-DD'); // 当前日期的年-月-日字符串形式
    this.nowTime = `物流信息-${nowStr}.xlsx`;

  }
  /**
 * 查看
 * @param {any} item
 */
  saleRequestView(record: any): void {
    this.router.navigate(['/marketing/salereq', record.sale_request_id], { queryParams: this.exportParams });
  }


  textpx() {
    this.modal
      .createStatic(
        SalereqSynthesizePrint,
        {
          extraData: {},
          data: {},
          printParams: { type: 15, model_id: 1 },
        },
        {
          size: 'md',
          modalOptions: {
            nzTitle: `打印-第一份:#${this.deepGet(
              {},
              'id',
            )}`,
          },
        },
      )
      .subscribe();
  }

}
