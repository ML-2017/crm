import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MainDataBusinessManageEditComponent } from '../edit/edit.component';
import { MainDataBusinessManageDeliveryComponent } from '../delivery/delivery.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { MainDataService } from '../../../../service/main-data.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-business-manage-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class MainDataBusinessManageListComponent extends TableBasis
  implements OnInit {
  url: string = '/alias/delivery_company/list';
  nzOptions: [];
  values: string[] | null = null;
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '商业公司',
        ui: {
          placeholder: '请输入商业公司',
        },
      },
      uf_code: {
        type: 'string',
        title: '商业公司编码',
        enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
        ui: {
          placeholder: '请输入商业公司编码',
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '启用', value: '1' },
          { label: '停用', value: '0' },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      type: 'link',
      sort: { default: 'descend' },
      index: 'id',
      width: '60px',
      fixed: 'left',
      click: (record) => {
        this.router.navigate(['/main-data/business-manage', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司',
      index: 'bind_sys_companies',
      render: 'bind_sys_companies',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '商业公司名称',
      index: 'name',
      filter: {
        key: 'name',
        type: 'keyword',
      },
    },
    {
      title: '我的',
      render: 'favor',
      index: 'favor',
      filter: {
        menus: [
          { text: '我的客户', value: 1 },
          { text: '所有客户', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: 'NCC编码',
      index: 'ncc.code',
      filter: {
        key: 'code',
        type: 'keyword',
      },
    },
    {
      title: '发票类型',
      index: 'invoice_type_name',
    },
    { title: '省市区县', index: 'province_name', render: 'region' },
    { title: '风险预警', index: 'risk_warning', render: 'riskWarning' },
    {
      title: '打印物流标签',
      index: 'is_print_of_express',
      format: item => (item.is_print_of_express == 0 ? '否' : '是'),
    },
    { title: '物流标签公司简称', index: 'short_name_of_express' },
    {
      title: '合同数（份）',
      index: 'agreements_count',
      render: 'agreements_count',
    },
    {
      title: '状态',
      index: 'status_text',
      filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '启用', value: '1' },
          { text: '停用', value: '0' },
        ],
      },
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MainDataBusinessManageEditComponent,
                { record, title: '编辑' },
                { size: 1360 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '查看',
          click: record => {
            this.modal
              .create(
                MainDataBusinessManageEditComponent,
                { record, title: '查看', isView: true },
                { size: 1360 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '协议配送范围',
          click: record => {
            this.modal
              .create(
                MainDataBusinessManageDeliveryComponent,
                { record, title: '协议配送范围', isView: true },
                { size: 600 },
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  /** 匹配风险预警项 */
  diffWarn(array) {
    const attr = [];
    if (Array.isArray(array)) {
      array.forEach(ele => {
        ele.risk_warning.forEach(value => {
          switch (value) {
            case '1_0':
              attr.push({ text: `即将到期（${ele.sys_company.alias}）`, class: 'text-orange pr-sm' });
              break;
            case '1_1':
              attr.push({ text: `证照到期（${ele.sys_company.alias}）`, class: 'text-red pr-sm' });
              break;
            case '2_0':
              attr.push({ text: `证照即将到期（${ele.sys_company.alias}）`, class: 'text-orange pr-sm' });
              break;
            case '2_1':
              attr.push({ text: `证照到期（${ele.sys_company.alias}）`, class: 'text-red pr-sm' });
              break;
            case '3_0':
              attr.push({ text: `合同即将到期（${ele.sys_company.alias}）`, class: 'text-orange pr-sm' });
              break;
            case '3_1':
              attr.push({ text: `合同到期（${ele.sys_company.alias}）`, class: 'text-red pr-sm' });
              break;
          }
        });
      });
    }
    return attr;
  }

  /** 批量修改商业公司状态 */
  businessManageChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._mainDataService
      .businessManageChangeStatus(ids, status)
      .subscribe(res => {
        if (res.code === 0) {
          this.reload();
        }
      });
  }

  /**
   * 合同查看
   * @param {any} item
   */
  view(record: any): void {
    this.router.navigate(['/marketing/business-manage', record.id]);
  }

  ngOnInit(): void {
    // this.nzOptions = this.cacheService.getNone('district');
  }

  //同步
  handSync(): void {
    this._mainDataService.companyBatchBindSysSync().subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
 * 加入我的
 * @param {number} id
 */
  favor(id?: number) {
    const ids: number[] = id ? [id] : this.getRowCheckIds();
    this._mainDataService.deliveryCompanyFavor(ids).subscribe((res) => {
      this.reload();
    });
  }

  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: '停用日期',
        fileName: '停用日期导入模板',
        url: '/alias/delivery_company/import_end_time',
        tempUrl: '/alias/delivery_company/downloadEndTimeTpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: '停用日期导入成功',
          failTitle: '停用日期导入失败',
          downloadTitle: '失败停用日期信息',
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
}
