import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { debounceTime } from 'rxjs/operators';
import { TableBasis } from '../../../table-basis';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
import { FlowAccountBookEditComponent } from '../edit/edit.component';
import { FlowAccountBookRecountComponent } from '../recount/recount.component';
import { format, isBefore, isAfter } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FlowService } from '../../../../service/flow.service'; @Component({
  selector: 'app-flow-account-book-list',
  templateUrl: './list.component.html',
})
export class FlowAccountBookListComponent extends TableBasis
  implements OnInit {
  url: string = `/delivery_company_psi/list`;
  exportUrl: string = '/delivery_company_psi/export';
  business_date_start: string = format(new Date(), 'YYYY-MM');
  business_date_end: string = format(new Date(), 'YYYY-MM');
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      // business_date: {
      //   type: 'string',
      //   title: '业务月份',
      //   ui: {
      //     widget: 'date',
      //     mode: 'month',
      //     format: 'YYYY-MM',
      //   }
      // },
      person_name: {
        type: 'string',
        title: '商务负责人',
        ui: { placeholder: '请输入商务负责人' },
      },
      source: {
        type: 'string',
        title: '采集供应商',
        enum: this.cacheService.getNone('ddl')['DELIVERY_SYNC_SOURCE'],
        ui: {
          placeholder: '请选择采集供应商',
          widget: 'select',
          allowClear: true,
        },
      },
      delivery_company_id: {
        type: 'string',
        title: '商业公司ID',
        ui: { placeholder: '请输入商业公司ID' },
      },
      delivery_company_name: {
        type: 'string',
        title: '商业名称',
        ui: { placeholder: '请输入商业名称' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_spec: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      goods_batch: {
        type: 'string',
        title: '货品批号',
        ui: { placeholder: '请输入货品批号' },
      },
      company_level: {
        type: 'string',
        title: '商业等级',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_LEVEL'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择商业等级'
        },
      },
      warning_type: {
        type: 'string',
        title: '库存风险提示',
        enum: this.cacheService.getNone('ddl')['INVENTORY_DAY_WARNING_TYPE'],
        ui: {
          placeholder: '请选择库存风险提示',
          widget: 'select',
          allowClear: true,
        },
      },
      upstream_name: {
        type: 'string',
        title: '上游商业',
        ui: { placeholder: '请输入上游商业' },
      },
      'dept_business_ids[]': {
        type: 'string',
        title: '部门',
        ui: {
          widget: 'fs-tree-select',
          allowClear: true,
          multiple: true,
          placeholder: '请选择部门',
          defaultExpandAll: true,
          checkable: true,
          dropdownStyle: { 'max-height': '60vh' },
          asyncData: () => {
            return this._businessGroup.getTreeOptions();
          }
        }
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id', type: 'link' },
    { title: '商业负责人', index: 'person_name', render: 'person_name' },
    { title: '采集供应商', index: 'delivery_company_manager.source_name' },
    {
      title: '商业公司',
      index: 'delivery_company',
      render: 'delivery_company',
    },
    {
      title: '货品名称',
      index: 'goods_name',
      render: 'goods',
    },
    { title: '货品规格', index: 'goods_spec' },
    { title: '所属部门', render: 'dept_business' },
    {
      title: '商业等级',
      index: 'company_level_name',
    },
    { title: '上游商业', index: 'upstream_name' },
    { title: '业务月份', index: 'business_date' },
    { title: '系统初始库存', index: 'init_inventory' },
    { title: '期初库存', index: 'qc_inventory' },
    { title: '本月购进', index: 'this_month_purchase_number' },
    { title: '异常购进', index: 'this_month_abnormal_purchase_number' },
    { title: '本月销售', index: 'this_month_sale_number' },
    { title: '其他出/入库', index: 'other_operate_number' },
    { title: '本月账面库存', index: 'this_month_book_inventory' },
    { title: '商业采集库存', index: 'this_month_delivery_company_inventory' },
    { title: '库存采集时间', index: 'gather_time' },
    { title: '库存差异分析', index: 'inventory_diff_memo', render: 'inventory_diff_memo' },
    { title: '库存天数', index: 'inventory_day' },
    { title: '前三月日均销量', index: 'three_month_avg_inventory' },
    {
      title: '库存风险提示',
      index: 'warning_type_tips',
      render: 'warning_type_tips',
      filter: {
        key: 'warning_type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['INVENTORY_DAY_WARNING_TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['comp.purchase.export']
      },
      buttons: [
        {
          text: '库存差异分析',
          iif: item => item._auth.edit,
          click: record => {
            record.type = 'analysis'
            this.modal
              .create(
                FlowAccountBookEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '修改初始库存',
          iif: item => item._auth.edit,
          click: record => {
            record.type = 'edit'
            this.modal
              .create(
                FlowAccountBookEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth.delete,
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: record => {
            this._flowService.deleteDeliveryCompanyPsi([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        },
      ]
    }
  ];

  constructor(private _injector: Injector,
    private _flowService: FlowService,
    public _businessGroup: BusinessGroupService,
    private _msg: NzMessageService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.searchFrom({ business_date_start: this.business_date_start, business_date_end: this.business_date_end })

    this.dataSend.listen.pipe(debounceTime(2000)).subscribe(param => {
      if (param.event === 'batchCalculate') {
        this.st.reload();
      }
    });
  }

  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '进销存台账',
        fileName: '进销存台账导入模板',
        url: '/delivery_company_psi/import',
        tempUrl: '/delivery_company_psi/downloadTpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '进销存台账导入成功',
          failTitle: '进销存台账导入失败',
          downloadTitle: '失败进销存台账信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
  /**
 * 开始月份校验
 */
  startDisabledDate = (current: Date): boolean => {
    return (isAfter(current, format(new Date(this.business_date_end).setMonth(new Date(this.business_date_end).getMonth() + 1), 'YYYY-MM')))
  };

  /** 结束月份校验 */
  endDisabledDate = (current: Date): boolean => {
    return (isBefore(current, format(this.business_date_start, 'YYYY-MM')))
  };

  onChangeMonth(): void {
    this.searchFrom({ business_date_start: format(this.business_date_start, 'YYYY-MM'), business_date_end: format(this.business_date_end, 'YYYY-MM') })
  }

  // 重置月份
  resetMonth(): void {
    this.business_date_start = format(new Date(), 'YYYY-MM');
    this.business_date_end = format(new Date(), 'YYYY-MM');
    this.searchFrom({ business_date_start: this.business_date_start, business_date_end: this.business_date_end })
  }

  /** 重新计算商业进销存*/
  recount(): void {
    this.modal
      .createStatic(FlowAccountBookRecountComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => { });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.deleteDeliveryCompanyPsi(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
