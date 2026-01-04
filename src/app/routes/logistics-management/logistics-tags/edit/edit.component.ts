import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { map } from 'rxjs/operators';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { format } from 'date-fns';
import { first } from 'lodash';
import { initialDeliveryMethodParams, InitialDeliveryFeePayerParams } from '../../../../interface/params.interface';
import { ContentComponent } from '../../../../shared/components/select-table/content/content';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { LogisticsTagsForm } from '../../../../interface/from.interface';
import { aliasCompanyConfig, saleRequestConfig } from '../../../../selects/index.select';
import { LogisticsTagsPrint } from '../../../../shared/prints-tpl/logistics-tags/logistics-tags.print';

@Component({
  selector: 'app-logistics-management-logistics-tags-edit',
  templateUrl: './edit.component.html',
  styleUrls: [],
})
export class LogisticsManagementLogisticsTagsEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  count: number = 0;
  // 打印实例
  logisticsTagsPrintInstance: LogisticsTagsPrint = null;

  schema: SFSchema = {
    properties: {
      sale_request_ids: { type: 'string', title: '销售申请单号' },
      sendto_area: { type: 'string', title: '收货地区', readOnly: true },
      amount: { type: 'number', title: '发货件数', readOnly: true },
      delivery_company_id: { type: 'string', title: '公司简称' },
      express_company_id: { type: 'string', title: '物流简称' },
      print_order_no: { type: 'string', title: '打印单号信息' },
      number_of_prints: { type: 'number', title: '打印份数', minimum: 0 },
      delivery_method: { type: 'number', title: '送货方式', enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_METHOD'], },
      delivery_fee_payer: { type: 'number', title: '送货费支付方', enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_FEE_PAYER'], readOnly: true },
      sendto_name: { type: 'string', title: '收货人', readOnly: true },
      sendto_address: { type: 'string', title: '收货地址', readOnly: true },
      sendto_phone: { type: 'string', title: '收货电话', readOnly: true },
    },
    required: [
      'sendto_area',
      'sale_request_ids',
      'delivery_company_id',
      'express_company_id',
      'print_order_no',
      'number_of_prints',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $gen_at: {
      widget: 'date',
      placeholder: '请选择标签日期',
    },
    $sale_request_ids: {
      widget: 'select-modal',
      placeholder: '请选择销售申请单号',
      config: saleRequestConfig({ params: { pageType: 'logistics-tags', }, attr: 'sale_requests' }, 'checkbox'),
      change: (items) => {
        const ids = items.map(m => m.id).filter(v => v);
        if (ids.length > 0 && (this.record.id ? this.count++ : ++this.count) > 0) {
          this._logisticsManagementService.expressLabelInitialBySaleRequests(ids).subscribe((res) => {
            if (res.code === 0 && this.sf) {
              this.sf.setValue('/amount', res.data.amount);
              this.sf.setValue('/number_of_prints', res.data.number_of_prints);
              this.sf.setValue('/print_order_no', res.data.print_order_no);
              this.sf.setValue('/sendto_area', res.data.sendto_area);
              this.sf.setValue('/sendto_name', res.data.sendto_name);
              this.sf.setValue('/delivery_company_id', this.deepGet(res.data, 'company.id'));
              this.sf.setValue('/express_company_id', this.deepGet(res.data, 'express_company.id'));
              this.sf.setValue('/sendto_address', res.data.sendto_address);
              this.sf.setValue('/sendto_phone', res.data.sendto_phone);
              this.sf._formData['delivery_company'] = res.data.company;
              // let params: initialDeliveryMethodParams = {
              //   express_company_id: this.deepGet(res.data, 'express_company.id'),
              //   amount: res.data.amount,
              //   'sale_request_ids[]': ids,
              // }
              this.getDeliveryMethod();
            }
          });
        }
      }
    },
    $sendto_area: {
      placeholder: '请填写收货地区',
    },
    $amount: {
      placeholder: '请填写发货件数',
    },
    $delivery_company_id: {
      widget: 'select-modal',
      config: aliasCompanyConfig({
        params: { is_valid: 1 },
        filterName: 'short_name_of_express',
        placeholder: '请选择公司简称',
        attr: 'delivery_company',
        beforeConfirm: (items, instance: ContentComponent) => {
          if (first(items).is_print_of_express === 0) {
            this._modalService.confirm({
              nzTitle: '提示',
              nzContent: '该公司默认不打印物流标签, 是否确定需要打印',
              nzBodyStyle: { padding: '16px' },
              nzOnOk: () => {
                instance.destroyModalInstance();
              }
            });
          } else {
            return true;
          }
        },
      }),
    },
    $express_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择物流简称',
      asyncData: () => {
        return this._logisticsManagementService.getCourierList({ ps: 1000 }).pipe(
          map((res) => {
            return res.data.map(m => ({ label: m.short_name, value: m.id, disabled: !m.status }));
          })
        );
      },
      change: () => {
        setTimeout(() => {
          this.getDeliveryMethod();
        }, 100);
      }
    },
    $print_order_no: {
      placeholder: '请填写打印单号信息',
    },
    $number_of_prints: {
      placeholder: '请填写打印份数',
    },
    $delivery_method: {
      widget: 'select',
      placeholder: '请选择送货方式',
      change: () => {
        setTimeout(() => {
          this.getDeliveryFeePayer();
        }, 100);
      }
    },
    $delivery_fee_payer: {
      widget: 'select',
      placeholder: '请选择送货费支付方',
      visibleIf: {
        delivery_method: (value: any) => {
          return value === 2;
        },
      },
    },
    $sendto_name: {
      placeholder: '请填写收货人',
    },
    $sendto_address: {
      placeholder: '请填写收货地址',
    },
    $sendto_phone: {
      placeholder: '请填写收货电话',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _modalService: NzModalService,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
    this.logisticsTagsPrintInstance = new LogisticsTagsPrint(this._injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._logisticsManagementService.logisticsTagsView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  /** 获取收货方式 */
  getDeliveryMethod(): void {
    let params: initialDeliveryMethodParams = {
      express_company_id: this.sf.getValue('/express_company_id'),
      amount: this.sf.getValue('/amount'),
      'sale_request_ids[]': this.sf.getValue('/sale_request_ids'),
    }
    this._logisticsManagementService.getDeliveryMethod(params).subscribe((res) => {
      if (res.code === 0) {
        this.sf.setValue('/delivery_method', res.data.delivery_method);
        this.getDeliveryFeePayer();
      }
    });
  }

  /** 获取送货费支付方 */
  getDeliveryFeePayer(): void {
    let params: InitialDeliveryFeePayerParams = {
      express_company_id: this.sf.getValue('/express_company_id'),
      amount: this.sf.getValue('/amount'),
      delivery_method: this.sf.getValue('/delivery_method'),
      'sale_request_ids[]': this.sf.getValue('/sale_request_ids'),
    }
    this._logisticsManagementService.getDeliveryFeePayer(params).subscribe((res) => {
      if (res.code === 0) {
        this.sf.setValue('/delivery_fee_payer', res.data.delivery_fee_payer);
      }
    });
  }

  /** 打印 */
  printFun(main_id: number, value: LogisticsTagsForm): void {
    this.logisticsTagsPrintInstance.extraData = [{
      main_id: main_id,
      print_order_no: value.print_order_no,
      label_date: format(new Date(), 'YYYY-MM-DD'),
      number_of_prints: value.number_of_prints,
      deliveryCompany: this.deepGet(value, 'delivery_company.short_name_of_express'),
      expressCompany: this.deepGet(value, 'express_company.short_name'),
      sendto_area: value.sendto_area,
      amount: String(value.amount),
    }];
    this.logisticsTagsPrintInstance.isPrintFhd = false;
    this.logisticsTagsPrintInstance.isPrintLabel = true;
    this.logisticsTagsPrintInstance.saleRequestList = [];
    this.logisticsTagsPrintInstance.printParams = {
      type: 16,
      model_id: main_id
    };
    this.logisticsTagsPrintInstance.print(false);
  }

  /**
   * 提交
   * @param {LogisticsTagsForm} value 表单数据
   * @param {boolean} isPrint 是否打印
   */
  save(value: LogisticsTagsForm, isPrint: boolean): void {
    if (this.record.id > 0) {
      this._logisticsManagementService.logisticsTagsEdit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          if (isPrint) {
            this.printFun(this.record.id, res.data);
          }
          this.modal.close(true);
        }
      });
    } else {
      this._logisticsManagementService.logisticsTagsAdd(value).subscribe((res) => {
        if (res.code === 0) {
          if (isPrint) {
            this.printFun(res.data.id, res.data);
          }
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
