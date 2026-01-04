import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { LogisticsManagementLogisticsTagsEditComponent } from '../edit/edit.component';
import { chunks } from '../../../../utils/utils-function';
import { ACLService } from '@delon/acl';
import { sumBy } from 'lodash';
import { format } from "date-fns";
import {
  transformSTColumnFilterMenu,
  transformUploadFile,
} from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { Observable } from 'rxjs';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { LogisticsManagementLogisticsTagsBatchGenerateComponent } from '../batch-generate/batch-generate.component';
import { LogisticsTagsPrint } from '../../../../shared/prints-tpl/logistics-tags/logistics-tags.print';
import { LogisticsTags } from '../../../../interface/component/print.interface';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';

@Component({
  selector: 'app-logistics-management-logistics-tags-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class LogisticsManagementLogisticsTagsListComponent extends TableBasis implements OnInit {
  url: string = '/express/label/list';
  exportUrl: string = '/express/label/export';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  enumExpressCompany: any[] = (this.cacheService.getNone('express_company') as any[]).map(m => ({ label: m.short_name, value: m.id }));
  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        }
      },
      sendto_area: {
        type: 'string',
        title: '收货地区',
        ui: {
          placeholder: '请选择收货地区',
        }
      },
      dc_short_name_of_express: {
        type: 'string',
        title: '公司简称',
        ui: {
          placeholder: '请输入公司简称',
        }
      },
      express_company_id: {
        type: 'string',
        title: '物流简称',
        enum: (this.cacheService.getNone('express_company') as any[]).filter(v => v.status === 1).map(m => ({ label: m.short_name, value: m.id })),
        ui: {
          widget: 'select',
          placeholder: '请选择物流简称',
        }
      },
      sendto_phone: {
        type: 'string',
        title: '收货电话',
        ui: {
          placeholder: '请输入收货电话',
        }
      },
      delivery_method: {
        type: 'string',
        title: '送货方式',
        ui: { widget: 'select', placeholder: '请选择送货方式' },
        enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_METHOD'],
      },
      delivery_fee_payer: {
        type: 'string',
        title: '送货费支付方',
        ui: { widget: 'select', placeholder: '请选择送货费支付方' },
        enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_FEE_PAYER'],
      },
      is_print: {
        type: 'string',
        title: '是否打印',
        enum: [
          { label: '未打印', value: 0 },
          { label: '已打印', value: 1 },
        ],
        ui: {
          placeholder: '请选择是否打印',
          widget: 'select',
          allowClear: true,
        }
      },
      created_at_start: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          end: 'created_at_end',
          format: 'YYYY-MM-DD',
        }
      },
      created_at_end: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD'
        },
      },
      outbound_at_from: {
        type: 'string',
        title: '出库日期',
        ui: {
          widget: 'date',
          showTime: true,
          end: 'outbound_at_to',
          format: 'YYYY-MM-DD HH:mm',
          grid: { span: 24 },
        }
      },
      outbound_at_to: {
        type: 'string',
        title: '出库日期',
        ui: {
          widget: 'date',
          showTime: true,
          format: 'YYYY-MM-DD HH:mm'
        },
      },
      gen_at_start: {
        type: 'string',
        title: '标签日期',
        ui: {
          widget: 'date',
          showTime: true,
          end: 'gen_at_end',
          format: 'YYYY-MM-DD HH:mm',
        }
      },
      gen_at_end: {
        type: 'string',
        title: '标签日期',
        ui: {
          widget: 'date',
          showTime: true,
          format: 'YYYY-MM-DD HH:mm'
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company_alias' },
    {
      title: '附件', index: 'attach', render: 'attach',
    },
    {
      title: '打印状态', index: '_print_count', format: (item) => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [{ text: '未打印', value: 0 }, { text: '已打印', value: 1 }],
        multiple: false,
      }
    },
    { title: '标签日期', index: 'gen_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    {
      title: '出库日期', index: 'outbound_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm',
      filter: {
        key: 'has_outbound_at',
        menus: [{ text: '无', value: 0 }, { text: '有', value: 1 }],
        multiple: false,
      }
    },
    { title: '销售申请单号', index: 'sale_requests', render: 'saleRequests' },
    { title: '收货地区', index: 'sendto_area' },
    { title: '件数', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '物流费用', index: 'express_fee' },
    { title: '公司简称', index: 'delivery_company.short_name_of_express' },
    { title: '打印单号信息', index: 'print_order_no' },
    {
      title: '物流简称', index: 'express_company.short_name',
      filter: {
        key: 'express_company_id',
        menus: (this.cacheService.getNone('express_company') as any[]).filter(v => v.status === 1).map(m => ({ text: m.short_name, value: m.id })),
        multiple: false,
      },
      render: 'short_name',
    },
    { title: '打印份数', index: 'number_of_prints', key: 'number_of_prints', statistical: { type: 'sum', currency: false }, render: 'number_of_prints', },
    {
      title: '送货方式', index: 'delivery_method_text',
      filter: {
        key: 'delivery_method',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_METHOD'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '送货费支付方', index: 'delivery_fee_payer_text',
      filter: {
        key: 'delivery_fee_payer',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_FEE_PAYER'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '收货人', index: 'sendto_name' },
    { title: '收货地址', index: 'sendto_address', render: 'sendto_address' },
    { title: '收货电话', index: 'sendto_phone' },
    { title: '更新人', index: 'updater.name' },
    { title: '更新时间', index: 'updated_at', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          acl: {
            ability: ['express_label.update']
          },
          click: (record) => {
            this.modal.create(LogisticsManagementLogisticsTagsEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '打印',
          iif: (record) => record.number_of_prints !== 0 && record._auth.print_label_and_fhd,
          click: (record) => {
            this.batchPrint([record], false, true);
          }
        },
        {
          text: '打印物流标签',
          iif: (record) => record.number_of_prints !== 0 && record._auth.print,
          click: (record) => {
            this.batchPrint([record], false, false);
          }
        },
        {
          acl: {
            ability: ['express_label.upload']
          },
          text: '上传附件',
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _aclService: ACLService,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add() {
    this.modal
      .createStatic(LogisticsManagementLogisticsTagsEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  // /** 批量生成 */
  // batchGenerate(): void {
  //   this.modal.create(LogisticsManagementLogisticsTagsBatchGenerateComponent, { i: { id: 0 } }, { size: 400 }).subscribe(() => this.reload());
  // }

  /** 批量打印 */
  batchPrint(rowData: any[], isBatch: boolean = true, isPrintFhd: boolean = false): void {
    const printAttr: LogisticsTags[] = [];
    /** 获取物流标签数据 */
    rowData.forEach((item) => {
      if (isBatch) {
        for (let i = 0; i < item.number_of_prints; i++) {
          printAttr.push({
            main_id: item.id,
            print_order_no: item.print_order_no,
            number_of_prints: item.number_of_prints,
            label_date: item.gen_at ? item.gen_at : format(new Date(), 'YYYY-MM-DD'),
            deliveryCompany: this.deepGet(item, 'delivery_company.short_name_of_express'),
            expressCompany: this.deepGet(item, 'express_company.short_name'),
            sendto_area: item.sendto_area,
            amount: item.amount,
          });
        }
      } else {
        printAttr.push({
          main_id: item.id,
          print_order_no: item.print_order_no,
          number_of_prints: item.number_of_prints,
          label_date: item.gen_at ? item.gen_at : format(new Date(), 'YYYY-MM-DD'),
          deliveryCompany: this.deepGet(item, 'delivery_company.short_name_of_express'),
          expressCompany: this.deepGet(item, 'express_company.short_name'),
          sendto_area: item.sendto_area,
          amount: item.amount,
        });
      }
    });
    /** 获取发货单数据 */
    const saleRequestIds: number[] = [];
    rowData.forEach((item) => {
      if (item.old_sale_requests && Array.isArray(item.old_sale_requests)) {
        item.old_sale_requests.forEach((sr: any) => {
          saleRequestIds.push(sr.id);
        });
      }
    });
    // 在这里增加按钮权限判断 有双打印按钮权限才一起打印
    if (saleRequestIds.length > 0 && isPrintFhd) {
      this._logisticsManagementService.getFhdListForPrint(saleRequestIds).subscribe((res) => {
        let saleRequestList: any[] = [];
        if (res.code === 0) {
          saleRequestList = res.data || [];
        }
        this.modal.createStatic(LogisticsTagsPrint, {
          extraData: printAttr,
          saleRequestList: saleRequestList,
          isBatch: isBatch,
          isPrintLabel: true,
          isPrintFhd: isPrintFhd,
          printParams: {
            type: 16,
            model_id: printAttr.map(m => m.main_id)
          }
        }, {
          size: 800,
          modalOptions: { nzTitle: `打印-物流标签/发货单` }
        }).subscribe(() => this.st.reload());
      });
    } else {
      // 如果没有销售申请ID，直接打开打印窗口
      this.modal.createStatic(LogisticsTagsPrint, {
        extraData: printAttr,
        saleRequestList: [],
        isBatch: isBatch,
        isPrintFhd: isPrintFhd,
        isPrintLabel: true,
        printParams: {
          type: 16,
          model_id: printAttr.map(m => m.main_id)
        }
      }, {
        size: 800,
        modalOptions: { nzTitle: `打印-物流标签` }
      }).subscribe(() => this.st.reload());
    }
  }

  /**
   * 统计当前选择行打印份数总和
   * @return {number}
   */
  get statisticsPrintTatal(): number {
    return sumBy(this.selectedRows, (o) => o.number_of_prints);
  }

  /**
   * 当前选择行打印份数是否包含0
   * @return {boolean}
   */
  get isPrintIncludesNought(): boolean {
    return this.selectedRows.some(v => v.number_of_prints === 0);
  }


  /**
   * 响应数据预处理钩子
   * @param {STData} 表格数据
   * @returns {STData}
   */
  resprocessCallback(data: STData[]): STData[] {
    return data.map((row) => {
      if (Array.isArray(row.sale_requests)) {
        row.old_sale_requests = row.sale_requests;
        row.sale_requests = chunks(row.sale_requests, 4);
      }
      return row;
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._logisticsManagementService.logisticsTagsRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 取消出库 */
  cancelOutbound(): void {
    const ids: number[] = this.getRowCheckIds();
    this._logisticsManagementService.logisticsTagsCancelOutbound(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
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
  * 上传附件
  * @param {number} pkid 对应记录ID
  * @param {string[]} files 附件地址
  * @param {FUnction} removeCallback 删除附件成功后的回调
  * @param {Function} callback 关闭模态框的回调
  * @returns {boolean} 成功返回true
  */
  uploadFile(
    pkid: number,
    files: string[],
    removeCallback?: Function,
    callback?: Function,
  ): Observable<boolean> {
    const f = transformUploadFile(files);
    return this.modal.createStatic(
      AttachUploadComponent,
      {
        pkid: pkid,
        opid: '170001',
        fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
        removeCallback: removeCallback,
      },
      {
        size: 'md',
        modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          },
        },
      },
    );
  }

  /**
 * 编辑打印次数
 * @param {object} value
 * @param {any} item 编辑行数据
 * @param {any} instance 实例
 */
  editChange(value, item, instance): void {
    this._logisticsManagementService
      .editPrintNumber(item.id, value.number_of_prints)
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
          this.reload();
        } else {
          instance.recoverValue();
        }
      });
  }

  /**
   * 编辑物流简称
   * @param {number} express_company_id
   * @param {number} id 物流标签ID
   */
  editExpressCompany(express_company_id: number, id: number): void {
    const old_express_company_id = this.st._data.find(item => item.id === id).express_company.id;
    this._logisticsManagementService.editExpressCompany(id, express_company_id).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      } else {
        this.st._data.forEach((item, idx) => {
          if (item.id === id) {
            this.st.setRow(idx, { express_company_id: old_express_company_id });
          }
        });
      }
    });
  }
}
