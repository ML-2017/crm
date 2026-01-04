import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnumType } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { SalereqService } from '../../../../service/salereq.service';
import { UFService } from '../../../../service/uf.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { isBefore } from 'date-fns';
import { first, last } from 'lodash';
import { transformFactorySelect } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { NzModalService } from 'ng-zorro-antd/modal';
import { mobile, isEmail } from '../../../../utils/form-validator';
import {
  customerConfig,
  companyConfig,
  reqContactConfig,
  agreementConfig,
  ysbangOrderConfig,
} from '../../../../selects/index.select';
import { MarketingSalereqEditProvisAgreementComponent } from '../edit-provis-agreement/edit-provis-agreement.component';
import { ModalHelper } from '@delon/theme';
import { MarketingShipAddressEditComponent } from '../../ship-address/edit/edit.component';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';

@Component({
  selector: 'app-marketing-salereq-edit',
  templateUrl: './edit.component.html',
  styles: [
    `
      .ml-110 {
        margin-left: 110px;
      }
    `,
  ],
})
export class MarketingSalereqEditComponent extends BaseForm implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  originIdShow: boolean;
  validateForm: FormGroup;
  confirmModal?: NzModalRef; // For testing by now
  i: any;
  isShowOrder: boolean = false;
  /** 创建者id */
  creator_id = 0;
  /** 是否显示 [收货人选择] 项 */
  iSendtoSelectorShow: boolean;
  /** 客户 */
  customer: any;
  /** 合同 */
  agreement: any;
  /** 收货人 */
  contact: any;
  /** 商业公司 */
  company: any;
  /** 集团公司 */
  companiesOptions: SFSchemaEnumType[] = this.cacheService.getNone('companies');
  /** 厂家 */
  factory: SFSchemaEnumType[] = transformFactorySelect(
    this.cacheService.getNone('factory_all'),
  );
  /** 运输方式 */
  trans: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'SALE_REQ.TRANS_METHOD'
  ];
  /** 付款方式 */
  payment: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'SALE_REQ.PAYMENT_TYPE'
  ];
  /** JS标准 */
  jsPriceTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'SALE_REQUEST.JS_PRICE_TYPE'
  ];
  /** 发票类型 */
  invoiceTypeOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'SALE_REQ.INVOICE_TYPE'
  ];

  /**发货要求 */
  sendtoRequireOptions: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'SALE_REQUEST.SENDTO_REQUIRE'
  ];
  /** 省市区县 */
  district: SFSchemaEnumType[] = this.cacheService.getNone('district');
  /** 客户选择 */
  customerConfig: selectModal = customerConfig({
    params: { favor: 1, formal: 1 },
  });

  /** 商业公司 */
  companyConfig: selectModal = companyConfig({
    params: { disabled: 0, status: 1 },
  });

  /** 收货人 */
  contactConfig: selectModal = reqContactConfig({
    params: { disabled: 0, duty: 2 },
  });
  /** 收货人 */
  invoiceContactConfig: selectModal = reqContactConfig({
    params: { disabled: 0, duty: 17 },
  });

  /** 合同选择 */
  agreementConfig: selectModal = agreementConfig({ params: {} });

  /**电商订单 */
  ysbangOrderData: any;
  ysbangOrderConfig: selectModal = ysbangOrderConfig(
    { params: { except_sale_request: 1, pageType: 'salereq' } },
    'checkbox',
  );
  agreementIds: any[] = [];
  phoneStatus: string = '';
  emailStatus: string = '';
  delivery_company_address_list: any[] = [];
  /** 发货物流 */
  expressCompanyOptions: {
    label: string;
    value: number;
    disabled: boolean;
    default_logistics: number;
  }[] = [];
  searchSchema: SFSchema = {
    properties: {
      keyword: {
        type: 'string',
        title: '关键字查询',
        ui: {
          spanLabelFixed: 100,
          placeholder: '请输入关键字',
          // grid: { span: 10 },
        },
      },
      type: {
        type: 'number',
        title: '协议类型',
        enum: this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
        ui: {
          widget: 'select',
          width: 220,
          spanLabelFixed: 80,
          placeholder: '请选择协议类型',
          allowClear: true,
        },
      },
    },
  };

  /** 显示借支协议 */
  showProvisionaBtn: boolean = false;

  /** 借支协议Record */
  provisRecord: any = {};

  /** 是否显示提示 */
  isShowMsg: boolean = false;

  /** 提示内容 */
  showMsgTitle: string = '';

  constructor(
    private modal: NzModalRef,
    private _salereqService: SalereqService,
    private _ufService: UFService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
    private _modal: NzModalService,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      sys_company_id: [null, [Validators.required]],
      ysbang_order_ids: [null],
      customer_id: [{ value: null, disabled: true }, [Validators.required]],
      delivery_company_id: [
        { value: null, disabled: true },
        [Validators.required],
      ],
      sendto_selector_name: [null],
      sendto_district_id: [null, [Validators.required]],
      sendto_name: [null, [Validators.required]],
      sendto_phone: [null, [Validators.required]],
      delivery_company_address_id: [null, [Validators.required]],
      sendto_address: [null, [Validators.required]],
      sub_sale_memo: [null],
      memo: [null],

      trans_method: [null, [Validators.required]],
      freight: [0],
      invoice_need: [0, [Validators.required]],

      fpsjr_id: [null],
      fpsjr_name: [null],
      fpsjr_phone: [null],
      fpsjr_email: [null],

      invoice_follow: [1],
      invoice_type: [1, [Validators.required]],
      payment_type: [null, [Validators.required]],
      js_price_type: [2, [Validators.required]],

      express_company_id: [null, [Validators.required]],
      default_logistics: [
        { value: null, disabled: true },
        [Validators.required],
      ],

      back_flag: [{ value: 0, disabled: true }],
      origin_id: [null],
      need_to_ship: [1, [Validators.required]],
      need_to_exchange: [null],
      name: [null],
      phone: [null],
      email: [null],
      warehouse_address: [null],
      sendto_require: [0, [Validators.required]],
      design_sendto_date: [null, [Validators.required]],
      is_group_delivery: [null, [Validators.required]],
      contact_invoice: [{}],
      delivery_company_info: {},
    });
  }

  ngOnInit(): void {
    this.getExpressCompanyOptions();
    if (this.settingsService.user.dept_id === 54) {
      this.isShowOrder = true;
    }
    if (this.record.id > 0) {
      this._salereqService.view(this.record.id).subscribe((res) => {
        const data = res.data;
        data.delivery_company_address_id = data.delivery_company_address_id
          ? data.delivery_company_address_id
          : 0;
        this.i = data;
        this.i.sendto_district_id = res.data.sendto_area_path;
        this.creator_id = res.data.creator_id;
        this.setFormDisabledItems(
          this.validateForm,
          ['sys_company_id', 'back_flag'],
          data.dtl_count,
        );
        data.invoice_type = this.deepGet(
          data.delivery_company_info,
          'invoice_type',
        );
        data.warehouse_address = this.deepGet(
          data.delivery_company_info,
          'warehouse_address',
        );
        this.delivery_company_address_list = [
          {
            id: data.delivery_company_address_id,
            address: data.sendto_address,
          },
        ];
        this.sendtoRequireChange(data.sendto_require);
        if (data.contact_invoice) {
          let name = this.deepGet(data.contact_invoice, 'name');
          let phone = this.deepGet(data.contact_invoice, 'phone');
          let email = this.deepGet(data.contact_invoice, 'email');
          this.validateForm.patchValue({
            name: name,
            phone: phone,
            email: email,
          });
          this.phoneValidator(phone);
          this.emailValidator(email);
        }
        this.getDeliveryCompanyAddressList(data.delivery_company_id, true);
        if (this.settingsService.user.dept_id === 54) {
          if (data.ysbangs.length > 0) {
            data.ysbangs.forEach((ele) => {
              ele.name = ele.order_id;
            });
          }
          this.ysbangOrderData = data.ysbangs;
          this.validateForm.patchValue({
            ysbang_order_ids:
              data.ysbangs.length > 0
                ? data.ysbangs.map((m) => m.id)
                : data.ysbangs,
          });
        }
        if (res.data.type == 4 && res.data.need_to_ship == 0) {
          this.setFormDisabledItems(
            this.validateForm,
            ['customer_id', 'delivery_company_id'],
            false,
          );
        }

        // 转换布尔值为数值
        if (res.data.back_flag !== undefined) {
          this.originIdShow = data.back_flag;
          data.back_flag = Number(data.back_flag);
        }

        if (res.code === 0) {
          this.customer = data.customer;
          this.company = data.company;
          this.agreement = data.agreements;
          this.validateForm.patchValue(data);
          this.setSysCompanyID();
          // 页面初始化不会触发sys_company_id赋值 所以编辑先赋值hack
          this.agreementConfig.params['sys_company_id'] = data.sys_company_id;
        }
      });
    } else {
      this.sendtoRequireChange(0);
      this.validateForm.patchValue({
        customer_id: this.customer && this.customer.id,
      });
    }
  }

  /** 获取发货物流列表 */
  getExpressCompanyList(id: number) {
    this._salereqService.getExpressCompanyList(id).subscribe((res) => {
      if (res.code === 0) {
        let data = res.data.express_company;
        this.validateForm.patchValue({
          express_company_id: data.id,
          default_logistics: data.default_logistics,
        });
      }
    });
  }
  /** 获取发货物流 */
  getExpressCompanyOptions() {
    this._logisticsManagementService
      .getCourierList({ ps: 1000 })
      .subscribe((res) => {
        if (res.code === 0) {
          this.expressCompanyOptions = res.data.map((m) => ({
            label: m.name,
            value: m.id,
            disabled: !m.status,
            default_logistics: m.default_logistics,
          }));
        }
      });
  }

  /** 选择发货物流 */
  changeExpressCompany(value: number) {
    const default_logistics = this.expressCompanyOptions.find(
      (m) => m.value === value,
    ).default_logistics;
    this.validateForm.patchValue({
      default_logistics: default_logistics,
    });
  }

  /**
   * 指定发货日期范围限制
   * @param {Date} current
   * @returns {boolean}
   */
  disabledSendtoDate = (current: Date) => {
    return isBefore(current, new Date());
  };

  phoneValidator(val) {
    let item: any = mobile(val);
    if (item.length > 0) {
      this.phoneStatus = 'error';
      return;
    }
    this.phoneStatus = '';
  }

  emailValidator(val) {
    let item: any = isEmail(val);
    if (item.length > 0) {
      this.emailStatus = 'error';
      return;
    }
    this.emailStatus = '';
  }
  /**
   * 发货地址申请
   */
  applyDeliveryCompanyAddress(): void {
    this.modalHelper
      .create(
        MarketingShipAddressEditComponent,
        {
          i: {
            id: 0,
            delivery_company_id: this.getFormItem('delivery_company_id'),
            delivery_company: this.company,
          },
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.close();
        this.router.navigate(['/marketing/ship-address'], {
          queryParams: { idx: 0 },
        });
      });
  }

  /**
   * 提交表单
   * @param {SalereqForm} value
   */
  submitForm(value: SalereqForm): void {
    let mobileList: any = mobile(value.phone);
    let emailList: any = isEmail(value.email);
    if (mobileList.length > 0) {
      this._message.info(mobileList[0].message);
      return;
    }
    if (emailList.length > 0) {
      this._message.info(emailList[0].message);
      return;
    }
    this.inspectPhone(value);
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset({
      back_flag: 0,
      need_to_ship: 1,
    });
  }

  /**
   * 退货标记
   * @param {number} value
   */
  backflag(value: number): void {
    value === 1 ? (this.originIdShow = true) : (this.originIdShow = false);
  }

  /**
   * 所属公司值变化回调
   * @param {number} value
   */
  sysCompanyChange(value: number): void {
    const sys_company_id = this.getFormItem('sys_company_id');
    this.setSysCompanyID();
    this.setFormDisabledItems(
      this.validateForm,
      ['customer_id', 'delivery_company_id'],
      !sys_company_id,
    );
    this.validateForm.patchValue({
      customer_id: null,
      delivery_company_id: null,
    });
  }

  /** 客户|商业公司查询参数 */
  setSysCompanyID() {
    const sys_company_id = this.getFormItem('sys_company_id');
    this.customerConfig.params.sys_company_id = sys_company_id;
    this.companyConfig.params.sys_company_id = sys_company_id;
  }

  /**
   * 选择客户回调
   * @param {any} items 当前选择的值
   */
  customerChange(items: any[]): void {
    this.iSendtoSelectorShow = !!first(items);
    this.contactConfig.params = Object.assign(this.contactConfig.params, {
      customer_id: first(items) && first(items).id,
    });
    this.invoiceContactConfig.params = Object.assign(
      this.invoiceContactConfig.params,
      {
        customer_id: first(items) && first(items).id,
      },
    );
    this.provisRecord.customer = first(items);
    //根据客户ID获取客户数据
    if (!this.record.id && !this.isShowOrder) {
      this._salereqService
        .getConsigneeData(this.contactConfig.params)
        .subscribe((res) => {
          if (res.code === 0) {
            if (res.data.length > 0) {
              let customerData = first(res.data);
              this.validateForm.patchValue({
                sendto_name: customerData.name,
                sendto_phone: customerData.mobile,
              });
            } else {
              this.validateForm.patchValue({
                sendto_name: '',
                sendto_phone: '',
              });
              this._message.info('暂无收货人数据,请手动填写!');
            }
          }
        });
    }
  }
  /** 电商订单选择 */
  ysbangOrderChange(items: any[]) {
    const item = first(items);
    if (item.checked) {
      this.validateForm.patchValue({
        sendto_name: this.deepGet(item, 'order_data.drugstoreName'),
        sendto_district_id: item.area_path,
        sendto_phone: this.deepGet(item, 'order_data.recvPhone'),
        delivery_company_address_id: 0,
        sendto_address: this.deepGet(item, 'order_data.address'),
        warehouse_address: this.deepGet(item, 'order_data.regAddress'),
        delivery_company_id: this.deepGet(item, 'company.id'),
        customer_id: 17334,
      });
      this.company = item.company;
      this.customer = {
        id: 17334,
        name: '林盼（电商）',
        reg_province_name: '湖南省',
        city_name: '长沙市',
      };
      this.delivery_company_address_list = [
        {
          id: 0,
          address: this.deepGet(item, 'order_data.address'),
        },
      ];
    }
  }
  // 是否需收货
  changeIsBack(value) {
    if (value == 1) {
      this.validateForm.patchValue({
        need_to_exchange: 0,
      });
    } else {
      this.validateForm.patchValue({
        need_to_exchange: 1,
      });
    }
  }
  /**
   * 选择配送公司
   * @param {any} items 当前选择的值
   */
  companyChange(items: any[]): void {
    this.provisRecord.company = first(items);
    this.company = first(items);
    if (first(items).checked) {
      this.validateForm.patchValue({
        invoice_type:
          first(items).invoice_type == 0 ? null : first(items).invoice_type,
        warehouse_address: first(items).warehouse_address,
      });
      this.getDeliveryCompanyAddressList(first(items).id);
    }
  }
  /**
   * 获取配送公司收货地址列表
   * @param {number} companyId 配送公司ID
   */
  getDeliveryCompanyAddressList(
    companyId: number,
    isInit: boolean = false,
  ): void {
    this._salereqService
      .getDeliveryCompanyData(companyId, 1)
      .subscribe((res) => {
        if (res.code === 0) {
          if (!isInit) {
            if (res.count === 1) {
              let companyData = first(res.data);
              this.validateForm.patchValue({
                delivery_company_address_id: companyData.id,
                sendto_address: companyData.address,
              });
              this.getDeliveryCompanyAddressMatchArea(companyData.address);
            }
          }
          this.delivery_company_address_list = res.data;
        }
      });
  }

  /**
   * 选择收货地址回调
   * @param {number} value 当前选择的收货地址ID
   */
  deliveryCompanyAddressChange(value: number): void {
    let companyAddressData = this.delivery_company_address_list.find(
      (item) => item.id === value,
    );
    if (companyAddressData) {
      this.validateForm.patchValue({
        sendto_address: companyAddressData.address,
      });
      this.getDeliveryCompanyAddressMatchArea(companyAddressData.address);
    }
  }

  /**
   * 根据地址匹配区域
   * @param {string} address 地址
   */
  getDeliveryCompanyAddressMatchArea(address: string): void {
    this._salereqService
      .getDeliveryCompanyAddressMatchArea(address)
      .subscribe((res) => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            sendto_district_id: res.data.area,
          });
        }
      });
  }

  // /**
  //  * 获取单个配送公司
  //  * @param {number} id 配送公司ID
  //  */
  // getOneCompany(id: number): void {
  //   this._ufService.ufCompanyView(id).subscribe((res) => {
  //     if (res.code === 0) {
  //       this.validateForm.patchValue({
  //         invoice_type: res.data.invoice_type,
  //       })
  //     }
  //   });
  // }

  /**
   * @description: 选择协议回调
   * @param {String} name 名称 备注
   */
  agreementChange(items: any[]) {
    this.agreementIds = items || [];
  }

  /**
   * 选择收货人回调
   * @param {any} items 当前选择值
   */
  conactChange(items: any): void {
    const contact = first(items);
    this.getExpressCompanyList(last(contact.sendto_area_path));
    this.validateForm.patchValue({
      sendto_name: contact.name,
      sendto_phone: contact.mobile,
    });
  }

  /**
   * 收货地区变化回调
   * @param {number[]} item 当前选择值
   */
  sendtoDistrictChange(item: number[]): void {
    console.log('收货地区变化', item);
    this.getExpressCompanyList(last(item));
  }

  /**
   * 发票收件人回调
   * @param {any} items 当前选择值
   */
  fpsjrChange(items: any): void {
    const contact = first(items);
    this.validateForm.patchValue({
      name: contact.name,
      phone: contact.mobile,
      email: contact.email,
    });
  }

  /**
   * 新建临时借支协议
   */
  showProvisionaAgreement(): void {
    this.modalHelper
      .create(
        MarketingSalereqEditProvisAgreementComponent,
        {
          i: this.provisRecord,
          record: {
            sys_company_id: this.getFormItem('sys_company_id'),
            customer_id: this.getFormItem('customer_id'),
            company_id: this.getFormItem('delivery_company_id'),
          },
        },
        { size: 'md' },
      )
      .subscribe((res) => {});
  }

  /**
   * 获取表单字段值
   */
  getFormItem(key: string) {
    return this.validateForm.get(key).value;
  }

  /**
   * 发货要求变化回调
   * @param {number} value 当前选择值
   */
  sendtoRequireChange(value: number): void {
    if (value === 1) {
      this.validateForm
        .get('design_sendto_date')
        .setValidators([Validators.required]);
    } else {
      this.validateForm.get('design_sendto_date').clearValidators();
    }
    this.validateForm.get('design_sendto_date').updateValueAndValidity();
  }
  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
  /** 电商订单处理 */
  ysbangOrderRes = (data: any[]): any[] => {
    data.forEach((item) => {
      item.id = item.id;
      item.name = item.order_id;
    });
    return data;
  };
  /**
   * 获取手机号信息
   */
  inspectPhone(value) {
    // 获取数据后调校验手机号接口 提示信息
    if (
      value.sys_company_id &&
      value.customer_id &&
      value.delivery_company_id &&
      value.sendto_phone
    ) {
      let params = {
        sys_company_id: value.sys_company_id,
        customer_id: value.customer_id,
        delivery_company_id: value.delivery_company_id,
        sendto_phone: value.sendto_phone,
        creator_id: this.creator_id,
      };
      this._salereqService.phoneNumberVerity(params).subscribe((res) => {
        if (res.code === 0) {
          if (value.back_flag == 0) delete value.origin_id;
          value.sendto_district_id = last(value.sendto_district_id);
          value.contact_invoice = {
            name: value.name,
            phone: value.phone,
            email: value.email,
          };
          value.delivery_company_info = {
            invoice_type: value.invoice_type,
            warehouse_address: value.warehouse_address,
          };
          if (res.msg) {
            //弹窗提示
            this.confirmModal = this._modal.confirm({
              nzTitle: `提醒：${res.msg},是否继续提交?`,
              nzCancelText: '重新编辑',
              nzOkText: '确认提交',
              nzOnOk: () =>
                new Promise((resolve, reject) => {
                  if (this.record.id > 0) {
                    this._salereqService
                      .edit(this.record.id, value)
                      .subscribe((res) => {
                        if (res.code === 0) {
                          this.modal.close(true);
                          setTimeout(
                            Math.random() > 0.5 ? resolve : reject,
                            100,
                          );
                        }
                      });
                  } else {
                    this._salereqService.add(value).subscribe((res) => {
                      if (res.code === 0) {
                        this.modal.close(res.data && res.data.id);
                        setTimeout(Math.random() > 0.5 ? resolve : reject, 100);
                      }
                    });
                  }
                }).catch(() => console.log('Oops errors!')),
            });
          } else {
            if (this.record.id > 0) {
              this._salereqService
                .edit(this.record.id, value)
                .subscribe((res) => {
                  if (res.code === 0) {
                    this.modal.close(true);
                  }
                });
            } else {
              this._salereqService.add(value).subscribe((res) => {
                if (res.code === 0) {
                  this.modal.close(res.data && res.data.id);
                }
              });
            }
          }
        }
      });
    }
  }
}
