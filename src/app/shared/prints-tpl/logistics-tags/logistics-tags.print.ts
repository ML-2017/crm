import { Component, ElementRef, Injector, Input, OnInit, ViewChild } from '@angular/core';
import { LogisticsTags } from '../../../interface/component/print.interface';
import { logoBase64 } from './base64';
import { BasePrint } from '../base.print';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import QRious from 'qrious';

/**===================================== KA费用明细表(打印) ======================================= */

@Component({
  selector: 'js-logistics-tags-print',
  templateUrl: './logistics-tags.print.html',
  styleUrls: ['./logistics-tags.print.less'],
})
export class LogisticsTagsPrint extends BasePrint implements OnInit {
  @ViewChild('printTplHead', { static: true }) printTplHead: ElementRef<HTMLDivElement>;
  @ViewChild('printTplBody', { static: true }) printTplBody: ElementRef<HTMLDivElement>;
  @ViewChild('printTplFoot', { static: true }) printTplFoot: ElementRef<HTMLDivElement>;
  /** 额外数据 */
  @Input() extraData: LogisticsTags[] = null;
  /** 打印数据 */
  @Input() data: any[] = [{}];
  /** 是否批打 */
  @Input() isBatch: boolean;
  /** 是否打印发货单 */
  @Input() isPrintFhd: boolean;
  /** 是否打印物流标签 */
  @Input() isPrintLabel: boolean;
  /** 销售申请数据 */
  @Input() saleRequestList: any[] = null;
  /** 物流标签打印机 */
  logisticsTagsPinter: string = '';
  /** 发货单打印机 */
  deliveryOrderPinter: string = '';
  /** 发货单数据（用于打印） */
  initData: any[] = [];
  /** 打印模版选择 */
  printDiscountTemplate: string = ''; // 默认选择不单独打印

  constructor(
    protected _injector: Injector,
    private _modal?: NzModalRef,
    private _message?: NzMessageService) {
    super(_injector);
  }

  ngOnInit(): void {
    // 转换发货单数据格式
    if (this.saleRequestList && Array.isArray(this.saleRequestList) && this.saleRequestList.length > 0) {
      this.initData = this.saleRequestList.map(item => ({
        list: item.list || [],
        ccusname: item.ccusname || '',
        sale_request_id: item.sale_request_id || '',
        cdlcode: item.cdlcode || '',
        warehouse_address: item.warehouse_address || '',
        ddate: item.ddate || '',
        cstname: item.cstname || '',
        resp_person: item.resp_person || '',
        biller: item.biller || '',
        shipper: item.shipper || '',
        reviewer: item.reviewer || '',
        idiscount: item.idiscount || 0,
        iquantity: item.iquantity || 0,
        isum: item.isum || 0,
        sys_company_id: item.sys_company_id,
        qrcode: item.qrcode || '',
        page_num: item.page_num || 0,
        total_page: item.total_page || 0,
      }));
    }
  }

  /**
   * 改变物流标签打印机
   * @param {string} event
   */
  changeLogisticsTagsPinter(event: string): void {
    this.logisticsTagsPinter = event;
  }

  /**
   * 改变发货单打印机
   * @param {string} event
   */
  changeDeliveryOrderPinter(event: string): void {
    this.deliveryOrderPinter = event;
  }

  /**
   * 设置字体大小
   * @param {string} str
   * @returns {number}
   */
  setFontSize(str: string): number {
    str = String(str).trim();
    if (this.charCodeAtFun(str) <= 6) {
      return 26;
    } else if (this.charCodeAtFun(str) <= 8) {
      return 22;
    } else if (this.charCodeAtFun(str) <= 10) {
      return 19;
    } else if (this.charCodeAtFun(str) <= 12) {
      return 17;
    } else if (this.charCodeAtFun(str) <= 14) {
      return 15;
    } else if (this.charCodeAtFun(str) <= 16) {
      return 13;
    } else {
      return 12;
    }
  }

  /**
   * 字符串charCodeAt 编码
   * @param {string} str
   * @returns {number}
   */
  charCodeAtFun(str: string): number {
    const en: number[] = [], zh: number[] = [];
    for (let i = 0; i < str.length; i++) {
      if (str.charCodeAt(i) <= 255) {
        en.push(str.charCodeAt(i));
      } else {
        zh.push(str.charCodeAt(i));
      }
    }
    return (en.length / 2) + zh.length;
  }

  /**
   * 字符串文本换行
   * @param {string} str
   * @returns {string}
   */
  newline(str: string): string {
    let newStr: string = '';
    if (this.charCodeAtFun(str) < 16) return str;
    if (this.charCodeAtFun(str) > 16) {
      for (let i = 0; i < str.length; i++) {
        newStr = newStr + str[i];
        if (i === 16 || i === 16 * 2) {
          newStr = newStr + '\n';
        }
      }
    }
    return newStr;
  }

  /**
   * 打印物流标签
   * @param {boolean} isPrivew 是否是预览模式
   * @param {Function} callback 打印完成后的回调
   */
  printLogisticsTags(isPrivew: boolean = false, callback?: Function): void {
    const LODOP = this.lodop!;
    LODOP.PRINT_INITA('0mm', '0mm', '110mm', '60mm', '');

    // 如果指定了打印机，则设置打印机
    if (this.logisticsTagsPinter) {
      LODOP.SET_PRINTER_INDEXA(this.logisticsTagsPinter);
    }

    if (Array.isArray(this.extraData)) {
      this.extraData.forEach((item) => {
        LODOP.NewPage();
        LODOP.SET_PRINT_PAGESIZE(1, '110mm', '60mm', '');
        if (!this.isBatch) {
          LODOP.SET_PRINT_COPIES(item.number_of_prints);
        } else {
          LODOP.SET_PRINT_COPIES(1);
        }

        // 左边元素
        LODOP.SET_PRINT_STYLE('Alignment', 1);
        LODOP.SET_PRINT_STYLE('Bold', 1);
        LODOP.SET_PRINT_STYLE('FontSize', this.setFontSize(item.print_order_no));
        LODOP.ADD_PRINT_TEXT('12mm', '0mm', '60mm', '20mm', item.print_order_no);
        LODOP.SET_PRINT_STYLEA(0, 'LineSpacing', this.setFontSize(item.print_order_no) >= 22 ? '-6.4mm' : '-1.5mm');
        LODOP.SET_PRINT_STYLEA(0, 'LetterSpacing', '-0.2mm');
        LODOP.SET_PRINT_STYLE('FontSize', this.setFontSize(item.deliveryCompany));
        LODOP.ADD_PRINT_TEXT('28mm', '0mm', '80mm', '20mm', this.newline(item.deliveryCompany));
        LODOP.SET_PRINT_STYLEA(0, 'LetterSpacing', '-0.8mm');
        LODOP.SET_PRINT_STYLE('FontSize', this.setFontSize(item.sendto_area));
        LODOP.ADD_PRINT_TEXT('43mm', '0mm', '70mm', '20mm', this.newline(item.sendto_area));
        if (this.setFontSize(item.sendto_area) >= 21) {
          LODOP.SET_PRINT_STYLEA(0, 'LineSpacing', '-2mm');
        }
        LODOP.SET_PRINT_STYLEA(0, 'LetterSpacing', '-0.8mm');

        // 右边元素
        LODOP.SET_PRINT_STYLE('Alignment', 3);
        LODOP.SET_PRINT_STYLE('FontSize', 22);
        LODOP.ADD_PRINT_TEXT('12mm', '52mm', '29mm', '20mm', this.format(item.label_date, 'MM/DD'));
        LODOP.SET_PRINT_STYLEA(0, 'TextFrame', 2);
        LODOP.SET_PRINT_STYLE('FontSize', 28);
        LODOP.ADD_PRINT_TEXT(
          `${item.expressCompany && item.expressCompany.length <= 2 ? '28mm' : '24mm'}`, '53mm', '28mm', '20mm',
          item.expressCompany
        );
        LODOP.SET_PRINT_STYLEA(0, 'LineSpacing', '-4mm');
        LODOP.SET_PRINT_STYLE('FontSize', Number(item.amount) > 999 ? 40 : 50);
        LODOP.ADD_PRINT_TEXT('39mm', '53mm', '26mm', '20mm', item.amount);
        LODOP.SET_PRINT_STYLEA(0, 'LetterSpacing', '-2mm');
      });
    }

    LODOP.SET_PREVIEW_WINDOW(0, 1, 0, 600, 400, '');
    LODOP.SET_PRINT_MODE('AUTO_CLOSE_PREWINDOW', 1);

    if (LODOP.CVERSION) {
      setTimeout(() => {
        this.loading = false;
      }, 1000);
      if (callback) {
        LODOP.On_Return = (TaskID, Value) => {
          if (Value != '' && Value != '0') {
            if (typeof callback === 'function') {
              callback();
            }
          } else {
            if (typeof callback === 'function') {
              callback();
            }
          }
        };
      }
      isPrivew ? LODOP.PREVIEW() : LODOP.PRINT();
    } else if (callback) {
      callback();
    }
  }

  /**
   * 生成发货单body HTML
   * @param {any} data 发货单数据
   * @returns {string}
   */
  generateDeliveryOrderBodyHtml(data: any): string {
    if (!data || !data.list || !Array.isArray(data.list)) {
      return '';
    }
    const discountAmount = data.idiscount; // 折扣金额
    const quantityTotal = data.iquantity; // 数量合计
    const discountTotalAmount = data.isum; // 折后总金额

    // 获取当前选择的打印模版
    const template = this.printDiscountTemplate || 'hiddenDiscount';

    // template3 (empty): 空白模版，只显示表头和两行空白表格
    if (template === 'empty') {
      return `
        <table width="98%" style="font-family: '宋体'; font-size: 13px; border-collapse: collapse; table-layout: fixed;" border="1" cellspacing="0" cellpadding="3">
          <thead>
            <tr style="text-align: center;">
              <td style="width: 35px; word-wrap: break-word; word-break: break-all;">仓库</td>
              <td style="width: 60px; word-wrap: break-word; word-break: break-all;">药品通用名称</td>
              <td style="width: 80px; word-wrap: break-word; word-break: break-all;">规格</td>
              <td style="width: 30px; word-wrap: break-word; word-break: break-all;">单位</td>
              <td style="width: 40px; word-wrap: break-word; word-break: break-all;">数量</td>
              <td style="width: 40px; word-wrap: break-word; word-break: break-all;">单价</td>
              <td style="width: 60px; word-wrap: break-word; word-break: break-all;">价税合计</td>
              <td style="width: 47px; word-wrap: break-word; word-break: break-all;">批号</td>
              <td style="width: 68px; word-wrap: break-word; word-break: break-all;">批准文号</td>
              <td style="width: 45px; word-wrap: break-word; word-break: break-all;">剂型</td>
              <td style="width: 70px; word-wrap: break-word; word-break: break-all;">
                <div>生产日期</div>
                <div>有效期</div>
              </td>
              <td style="width: 102px; word-wrap: break-word; word-break: break-all;">
                <div>生产企业</div>
                <div>上市许可持有人</div>
              </td>
            </tr>
          </thead>
          <tbody>
            <tr style="height: 50px;">
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr style="height: 30px;">
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      `;
    }

    // template1 和 template2: 正常渲染数据
    let rowsHtml = '';
    data.list.forEach((item: any) => {
      rowsHtml += `
        <tr>
          <td>${item.cwhcode}</td>
          <td>${item.cinvname}</td>
          <td>${item.cinvstd}</td>
          <td>${item.cinvm_unit}</td>
          <td>${item.iquantity}</td>
          <td>${template === 'sowDiscount' ? item.itaxunitprice : item.iquotedprice}</td>
          <td>${item.isumdis}</td>
          <td>${item.cbatch}</td>
          <td>${item.approve_no}</td>
          <td>${item.type_text}</td>
          <td>
            <div>${item.produced_date}</div>
            <div>${item.validated_date}</div>
          </td>
          <td>
            <div>${item.manufacturer}</div>
            <div>${item.company_name}</div>
          </td>
        </tr>
      `;
    });

    // 构建 tfoot HTML
    let tfootHtml = '';

    // 判断是否显示折扣额
    let shouldShowDiscount = false;

    // 首先判断模版，如果选择了模版，按模版逻辑处理
    if (this.printDiscountTemplate) {
      // 如果选择了模版，按模版逻辑：sowDiscount 不显示折扣额，其他模版显示折扣额
      shouldShowDiscount = template !== 'sowDiscount';
    } else {
      // 如果没有选择模版，根据折扣金额判断
      // 如果折扣金额不为空字符串，显示折扣额；如果为空字符串，不显示折扣额
      shouldShowDiscount = discountAmount !== '' && discountAmount !== '0' && discountAmount !== null && discountAmount !== undefined;
    }

    if (!shouldShowDiscount) {
      // 不显示折扣额，只显示合计行
      tfootHtml = `
        <tr style="text-align: center;">
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td>${quantityTotal}</td>
          <td></td>
          <td>${discountTotalAmount}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      `;
    } else {
      // 显示折扣额，包含折扣行和合计行
      tfootHtml = `
        <tr style="text-align: center;">
          <td></td>
          <td>折扣额</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td>${discountAmount}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr style="text-align: center;">
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td>${quantityTotal}</td>
          <td></td>
          <td>${discountTotalAmount}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      `;
    }

    return `
      <table width="98%" style="font-family: '宋体'; font-size: 13px; border-collapse: collapse; table-layout: fixed;" border="1" cellspacing="0" cellpadding="3">
        <thead>
          <tr style="text-align: center;">
            <td style="width: 35px; word-wrap: break-word; word-break: break-all;">仓库</td>
            <td style="width: 60px; word-wrap: break-word; word-break: break-all;">药品通用名称</td>
            <td style="width: 80px; word-wrap: break-word; word-break: break-all;">规格</td>
            <td style="width: 30px; word-wrap: break-word; word-break: break-all;">单位</td>
            <td style="width: 40px; word-wrap: break-word; word-break: break-all;">数量</td>
            <td style="width: 40px; word-wrap: break-word; word-break: break-all;">单价</td>
            <td style="width: 60px; word-wrap: break-word; word-break: break-all;">价税合计</td>
            <td style="width: 47px; word-wrap: break-word; word-break: break-all;">批号</td>
            <td style="width: 68px; word-wrap: break-word; word-break: break-all;">批准文号</td>
            <td style="width: 45px; word-wrap: break-word; word-break: break-all;">剂型</td>
            <td style="width: 70px; word-wrap: break-word; word-break: break-all;">
              <div>生产日期</div>
              <div>有效期</div>
            </td>
            <td style="width: 102px; word-wrap: break-word; word-break: break-all;">
              <div>生产企业</div>
              <div>上市许可持有人</div>
            </td>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
        <tfoot>
          ${tfootHtml}
        </tfoot>
      </table>
    `;
  }

  /**
   * 生成发货单head HTML
   * @param {any} data 发货单数据
   * @returns {string}
   */
  generateDeliveryOrderHeadHtml(data: any, qrCodeUrl: string): string {
    // 判断是否为湖南方盛（支持数字1或字符串"1"，处理null/undefined的情况）
    const sysCompanyId = data.sys_company_id;
    const isHunanFangsheng = sysCompanyId != null && Number(sysCompanyId) === 1;
    const companyName = isHunanFangsheng ? '湖南方盛制药股份' : '广东方盛健盟药业';

    return `
      <table width="98%" style="font-family: '宋体'; font-size: 13px; border: none; border-collapse:collapse; table-layout: fixed;" border="1" cellspacing="0" cellpadding="3">
        <tbody>
          <tr>
            <td style="border: none;" colspan="12">
                <div style="position: relative; margin-bottom: 10px; display: flex; align-items: center; justify-content: center;">
                ${isHunanFangsheng ? `<div style="position: absolute; left: 30px; top: -18px;">
                  <img src="${logoBase64}" alt="logo" style="height: 55px;" />
                </div>` : ''}
                <h1 style="font-size: 20px; text-align: center; margin: 0;">${companyName}有限公司销售出库单</h1>
                <div style="position: absolute; left: 675px; top: -18px;">
                  <img src="${qrCodeUrl}" alt="二维码" style="height: 60px;" />
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="border: none;" colspan="12">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="width: 60%;">购货单位：${this.printDiscountTemplate !== 'empty' ? data.ccusname : ''}</div>
                <div style="width: 19%;margin-left: 10px;">预审单号：${this.printDiscountTemplate !== 'empty' ? data.sale_request_id : ''}</div>
                <div style="width: 21%;margin-left: 10px;">发货单号：${this.printDiscountTemplate !== 'empty' ? data.cdlcode : ''}</div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="border: none;" colspan="12">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;margin-bottom: 5px;">
                <div style="width: 60%; word-wrap: break-word; word-break: break-all; overflow-wrap: break-word;">收货地址：${this.printDiscountTemplate !== 'empty' ? data.warehouse_address : ''}</div>
                <div style="width: 19%; margin-left: 10px;">
                  <div style="width: 100%;margin-bottom: 6px; word-wrap: break-word; word-break: break-all;">销售日期：${this.printDiscountTemplate !== 'empty' ? data.ddate : ''}</div>
                  <div style="width: 100%; word-wrap: break-word; word-break: break-all;">经办人：${this.printDiscountTemplate !== 'empty' ? data.cstname : ''}</div>
                </div>
                <div style="width: 21%; margin-left: 10px;">
                  <div style="width: 100%;margin-bottom:6px; word-wrap: break-word; word-break: break-all;">发货日期：${this.printDiscountTemplate !== 'empty' ? data.ddate : ''}</div>
                  <div style="width: 100%; word-wrap: break-word; word-break: break-all;">责任人：${this.printDiscountTemplate !== 'empty' ? data.resp_person : ''}</div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    `;
  }

  /**
   * 生成发货单foot HTML
   * @param {any} data 发货单数据
   * @returns {string}
   */
  generateDeliveryOrderFootHtml(data: any): string {
    return `
      <table width="98%" style="font-family: '宋体'; font-size: 13px; border: none; border-collapse:collapse;" border="1" cellspacing="0" cellpadding="3">
        <tbody>
          <tr>
            <td style="border: none;" colspan="12">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="width: 25%;">制单人：${this.printDiscountTemplate !== 'empty' ? data.biller : ''}</div>
                <div style="width: 25%;">发货人：${this.printDiscountTemplate !== 'empty' ? data.shipper : ''}</div>
                <div style="width: 25%;">复核人(保管人)：${this.printDiscountTemplate !== 'empty' ? data.reviewer : ''}</div>
                <div style="width: 25%;">销售单位(盖章)：</div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="border: none;" colspan="12">
              <div style="display: flex; align-items: center; font-size: 12px;">
                <div>注:1.慎重申明:商品售出后,非质量问题恕不退货</div>
                <div style="margin-left: 77px;">2.联系电话:0731-88997188</div>
                <div style="margin-left: 77px;">3.生产地址:长沙市麓松路789号</div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="border: none; font-size: 12px;" colspan="12">
              <div>第一联:仓库留存联(白联),第二联:运费报销联(粉红联),第三联:发货回执联(蓝联),第四联:随货同行联(绿联),第五联:开票申请联(黄联)</div>
              <div style="text-align: center;font-size: 12px;margin-top: 4px;">第${this.printDiscountTemplate !== 'empty' ? data.page_num : '1'}页
              共${this.printDiscountTemplate !== 'empty' ? data.total_page : '1'}页</div>
            </td>
          </tr>
        </tbody>
      </table>
    `;
  }

  // 主要修改打印发货单的逻辑，确保批量打印时数据和页码正确渲染
  printDeliveryOrder(isPrivew: boolean = false, callback?: Function): void {
    if (!this.initData || this.initData.length === 0) {
      callback && callback();
      return;
    }

    const LODOP = this.lodop!;
    LODOP.PRINT_INIT('发货单打印');
    LODOP.SET_PRINT_PAGESIZE(0, '215mm', '140.5mm', '');

    // 设置打印机
    if (this.deliveryOrderPinter) {
      LODOP.SET_PRINTER_INDEXA(this.deliveryOrderPinter);
    }

    const template = this.printDiscountTemplate || 'hiddenDiscount';
    const dataToPrint = template === 'empty' ? [this.initData[0]] : this.initData;

    // 为每个发货单创建新页并生成对应的HTML
    dataToPrint.forEach((data, index) => {
      // 非第一个发货单添加新页分隔
      if (index > 0) {
        LODOP.NewPage();
      }

      const qrCodeUrl = this.generateSaleRequestQrCode(data.qrcode);
      const headHtml = this.generateDeliveryOrderHeadHtml(data, qrCodeUrl);
      const bodyHtml = this.generateDeliveryOrderBodyHtml(data);
      const footHtml = this.generateDeliveryOrderFootHtml(data);

      // 添加表头
      LODOP.ADD_PRINT_TABLE(15, 0, '100%', '100%', headHtml);

      // 添加表体
      LODOP.ADD_PRINT_TABLE(0, 0, '98%', '90.5mm', bodyHtml);
      LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);
      LODOP.SET_PRINT_STYLEA(0, 'Top2Offset', -100);

      // 添加表脚
      LODOP.ADD_PRINT_TABLE('108.5mm', 0, '98%', '35mm', footHtml);
      LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', 0);

      // 添加页码
      LODOP.ADD_PRINT_HTM('97%', 0, '100%', 20, '');

    });

    LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 1);
    LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

    if (LODOP.CVERSION) {
      setTimeout(() => this.loading = false, 1000);

      if (callback) {
        LODOP.On_Return = (TaskID, Value) => callback();
      }

      isPrivew ? LODOP.PREVIEW() : LODOP.PRINT();
    } else {
      callback && callback();
    }
  }

  /**
   * 同时打印物流标签和发货单
   * @param {boolean} isPrivew 是否是预览模式
   */
  print(isPrivew: boolean = false): void {
    if (this.isPrintLabel && !this.isPrintFhd) {
      isPrivew = true
    }
    // 验证打印机是否已选择
    if (!isPrivew) {
      if (this.isPrintLabel && !this.logisticsTagsPinter) {
        if (this._message) {
          this._message.warning('请先选择物流标签打印机');
        }
        return;
      }
      if (this.isPrintFhd && !this.deliveryOrderPinter) {
        if (this._message) {
          this._message.warning('请先选择发货单打印机');
        }
        return;
      }
    }
    this.loading = true;

    const hasLogisticsTags = Array.isArray(this.extraData) && this.extraData.length > 0;
    const hasDeliveryOrder = this.initData && this.initData.length > 0;

    if (!hasLogisticsTags && !hasDeliveryOrder) {
      this.loading = false;
      return;
    }

    // 定义打印完成后的回调
    const finishPrint = () => {
      // 创建打印日志
      // if (!isPrivew && hasLogisticsTags) {
        this.salereqService.createPrintLog(this.printParams).subscribe((res) => {
          if (res.code === 0) {
            this.print_st.load();
          }
          this.loading = false;
          if (this._modal) {
            this._modal.close(true);
          }
        });
      // } else {
      //   this.loading = false;
      //   if (isPrivew && this._modal) {
      //     // 预览模式下不关闭modal
      //   }
      // }
    };

    // 先打印物流标签，然后打印发货单
    if (hasLogisticsTags && hasDeliveryOrder) {
      // 先打印物流标签，完成后打印发货单
      this.printLogisticsTags(isPrivew, () => {
        // 物流标签打印完成后，打印发货单
        this.printDeliveryOrder(isPrivew, finishPrint);
      });
    } else if (hasLogisticsTags) {
      // 只打印物流标签
      this.printLogisticsTags(isPrivew, finishPrint);
    } else if (hasDeliveryOrder) {
      // 只打印发货单
      this.printDeliveryOrder(isPrivew, finishPrint);
    }
  }

  /**
   * 根据预售单号生成二维码
   * @param {string} value
   * @returns {string}
   */
  private generateSaleRequestQrCode(value: string): string {
    const qr = new QRious({
      value: this.printDiscountTemplate !== 'empty' ? value : '',
      size: 80,
      background: '#ffffff',
      foreground: '#000000',
      level: 'M',
    });
    return qr.toDataURL();
  }
}
