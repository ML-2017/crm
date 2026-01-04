import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { groupBy, merge, isEmpty } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { TransfersService } from '../../../../service/transfers.service';
import { TransfersMoneyCustomerPaymentEditComponent } from '../edit/edit.component';
import { TransferHkdkPrint } from '../../../../shared/prints-tpl/transfer-khdk/transfer-hkdk.print';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { TransfersKdkCheckSingle } from '../../check-single/kdk-check-single';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { filterSysCompany } from '../../../../utils/utils';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-transfers-money-customer-payment-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class TransfersMoneyCustomerPaymentListComponent extends TableBasis
  implements OnInit {
  url: string = '/transfer/kdk/list';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  searchSchema: SFSchema = {
    properties: {
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员(经办人)',
        },
      },
      company_name: {
        type: 'string',
        title: '单位名称',
        ui: {
          placeholder: '请输入单位名称(配送公司)',
        },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id === 8)
          .map(m => {
            return { label: m.name, value: m.id };
          }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        },
      },
      dept_id: {
        title: '部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          allowClear: true,
          showSearch: true,
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        },
      },
      dk_type: {
        type: 'string',
        title: '到款类型',
        enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择到款类型',
        },
      },
      kx_type: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择款项类型',
        },
      },
      updated_at_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'updated_at_to',
          format: 'YYYY-MM-DD',
        },
      },
      updated_at_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      width: '60px',
      fixed: 'left',
      type: 'link',
      click: item => {
        this.router.navigate(['/transfers/customer-payment', item.id], {
          queryParams: this.exportParams,
        });
      },
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          filterSysCompany(this.cacheService.getNone('companies')),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '打印状态',
      index: '_print_count',
      format: item => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [
          { text: '未打印', value: 0 },
          { text: '已打印', value: 1 },
        ],
        multiple: false,
      },
    },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '审批状态',
      index: 'check_result',
      render: 'check_result',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id === 8)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
      },
    },
    {
      title: '到款方式',
      index: 'dk_type_name',
      filter: {
        key: 'dk_type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '款项类型',
      index: 'kx_type_name',
      filter: {
        key: 'kx_type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '生单状态',
      index: 'sd_state',
      filter: {
        key: 'sd_state',
        menus: [
          { text: '未生成', value: 0 },
          { text: '已生成', value: 1 },
        ],
        multiple: false,
      },
    },
    {
      title: '业务经办人',
      index: 'operator.name',
      render: 'operator',
      filter: { type: 'keyword', key: 'operator_name' },
    },
    {
      title: '单位名称',
      index: 'company.name',
      render: 'company',
      filter: { type: 'keyword', key: 'company_name' },
    },
    { title: '代理区域', index: 'region' },
    {
      title: '汇款日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'hk_date',
    },
    { title: '汇入行', index: 'bank' },
    { title: '金额', index: 'amount' },
    { title: '汇款人(单位)', index: 'hk_user' },
    {
      title: '部门',
      index: 'dept.name',
      render: 'dept',
      filter: { type: 'keyword', key: 'dept_id' },
    },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    {
      title: '创建日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'created_at',
    },
    {
      title: '更新日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'updated_at',
      renderTitle: 'updated',
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: item => `打印(${item._print_count ? item._print_count : 0})`,
          acl: {
            ability: ['transfer.kdk.print'],
          },
          click: (record: any) => {
            this.modal
              .createStatic(
                TransferHkdkPrint,
                {
                  extraData: {
                    id: record.id,
                    creator: record.manager,
                    updater: record._flow,
                    created_at: record.created_at,
                    isBottomData: 'updater',
                    sys_company_id: record.sys_company_id,
                    dk_type_name: record.dk_type_name,
                  },
                  dtlData: {
                    cpersonname: record.operator ? record.operator.name : '',
                    ccusname: record.company ? record.company.name : '',
                    region: record.region,
                    hk_date: record.hk_date,
                    bank: record.bank,
                    amount: record.amount,
                    hk_user: record.hk_user,
                    cdepname: record.dept ? record.dept.name : '',
                    memo: record.memo,
                  },
                  printParams: { type: 8, model_id: record.id },
                },
                {
                  size: 'md',
                  modalOptions: {
                    nzTitle: `打印-客户到款通知单:#${this.deepGet(
                      record,
                      'id',
                    )}`,
                  },
                },
              )
              .subscribe();
          },
        },
        {
          text: '编辑',
          iif: item => this.deepGet(item, '_auth.edit'),
          click: record => {
            this.modal
              .create(
                TransfersMoneyCustomerPaymentEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          iif: item => this.deepGet(item, '_auth.edit'),
          click: record => {
            this._injector
              .get(uploadFile)
              .uploadFile(record.id, 50001, record.attach_files, () =>
                this.reload(),
              )
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    public fullSpinService: FullSpinService,
    private _aclService: ACLService,
    private _transfersService: TransfersService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.keyword) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(
        img => img.title === file.file_name,
      );
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }

  add(): void {
    this.modal
      .createStatic(
        TransfersMoneyCustomerPaymentEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 8, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 批量打印-审单
   * @returns {void}
   */
  checkSingle(): void {
    this.fullSpinService.createOpen();
    this._transfersService
      .getKdkDtlList({ main_ids: this.selectedRows.map(m => m.id).join(',') })
      .subscribe(res => {
        this.fullSpinService.close();
        this.selectedRows.forEach(item => {
          if (Array.isArray(res.data)) {
            res.data.forEach(value => {
              if (item.id == value.main_id) {
                merge(value, { main: item });
              }
            });
          }
        });
        if (res.code === 0) {
          this.modal
            .createStatic(
              TransfersKdkCheckSingle,
              {
                printTplClass: TransferHkdkPrint,
                title: '客户到款通知单',
                data: groupBy(res.data, o => o.main_id),
                type: 8,
                columns: [
                  { title: '业务经办人', index: 'main.cpersonname' },
                  { title: '单位名称', index: 'main.ccusname' },
                  { title: '区域', index: 'main.region' },
                  { title: '汇款日期', index: 'main.hk_date' },
                  { title: '汇入行', index: 'main.bank' },
                  { title: '汇入金额', index: 'amount' },
                  { title: '汇款人(或单位)', index: 'main.hk_user' },
                  { title: '部门', index: 'main.dept.name' },
                  { title: '备注', index: 'main.memo' },
                ],
              },
              { size: 1200 },
            )
            .subscribe(() => this.reload());
        }
      });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._transfersService.kdkRemove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
