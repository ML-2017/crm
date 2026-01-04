import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { UploadFile } from 'ng-zorro-antd/upload';
import { TableBasis } from '../../../table-basis';
import { DiscountGenerateTicketBargainBusinessDataEditComponent } from '../../generate-ticket-bargain/business-data-edit/edit.component';
import { DiscountGenerateTicketBargainGoodsDataEditComponent } from '../../generate-ticket-bargain/goods-data-edit/edit.component';
import { DiscountGenerateTicketBargainTerminalDataEditComponent } from '../../generate-ticket-bargain/terminal-data-edit/edit.component';
import { DiscountService } from '../../../../service/discount.service';

@Component({
  selector: 'app-generate-ticket-stock-import-ticket-discount-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class DiscountGenerateTicketStockImportTicketDiscountListComponent extends TableBasis implements OnInit {
  url: string = '';
  /** 下载模板地址 */
  tempUrl: string = '/ticket_discount/download_tpl?type=2';
  /** 上传的文件 */
  uploadFileList: UploadFile[] = [];
  /** 导入失败的记录 */
  matchFailList: any[] = [1, 2, 3];
  /** 商业主数据 */
  deliveryList: any[] = [];
  /** 货品主数据 */
  goodsList: any[] = [];
  /** 终端主数据 */
  terminalList: any[] = [];
  /** 导入按钮 loading */
  uploadLoading: boolean;
  // 缓存code
  cache_code: string = '';
  /** 重新清洗按钮 loading */
  reCleanLoading: boolean;
  /** 后端返回操作状态 */
  is_import_finished: number = null;

  columns: STColumn[] = [
    { title: '商业名称', index: 'delivery_company_name' },
    { title: '商业分子公司', index: 'delivery_child_company_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '规格', index: 'goods_type' },
    { title: '终端', index: 'terminal_name' },
    { title: '库存日期', index: 'ddate' },
    { title: '批号', index: 'c_batch' },
    { title: '补差数量', index: 'num' },
    { title: '补差单价', index: 'r_p' },
    { title: '补差金额', index: 'amount' },
  ];

  constructor(
    private _injector: Injector,
    private _discountService: DiscountService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 上传前的钩子
   * @param {UploadFile} file
   */
  beforeUpload = (file: UploadFile): boolean => {
    if (!this.uploadFileList.map(m => m.name).includes(file.name)) {
      this.uploadFileList.push(file);
    }
    return false;
  }

  /**
   * 删除已选文件
   * @param {UploadFile} file
   */
  removeFile = (file: UploadFile): void => {
    const idx = this.uploadFileList.map(m => m.uid).indexOf(file.uid);
    this.uploadFileList.splice(idx, 1);
  }

  /**
   * 开始导入
   */
  importFlow = () => {
    this.uploadLoading = true;
    const formData = new FormData();
    this.uploadFileList.forEach((file) => {
      formData.append('file', file as any);
    });
    formData.append('type', '2');
    this._discountService.ticketDiscountImport(formData).subscribe((res) => {
      this.uploadLoading = false;
      if (res.code === 0) {
        this.cache_code = res.data.code;
        this.is_import_finished = res.data.is_import_finished;
        this.url = `/ticket_discount/list_by_code?code=${res.data.code}`;
        this.uploadFileList = [];
        this.deliveryList = res.data.delivery_name;
        this.goodsList = res.data.goods_name;
        this.terminalList = res.data.terminal_name;
      }
    }, () => {
      this.uploadLoading = false;
      this.errorService.message.error('导入失败');
    });
  }

  /**
   * 重新清洗
   */
  reClean(): void {
    this.reCleanLoading = true;
    this._discountService.reWash(this.cache_code).subscribe((res) => {
      if (res.code === 0) {
        this.is_import_finished = res.data.is_import_finished;
        this.reCleanLoading = false;
        this.reload();
      }
    }, () => {
      this.reCleanLoading = false;
      this.errorService.message.error('重新清洗失败');
    });
  }

  /**
   * 创建商业别名
   * @param {any} item
   * @param {number} idx
   */
  createBusinessAlias(item: any, idx: number): void {
    this.modal.create(DiscountGenerateTicketBargainBusinessDataEditComponent, { i: { id: 0, alias_name: item, } }, { size: 'md' }).subscribe((res) => {
      if (res) {
        this.deliveryList.splice(idx, 1);
      }
    });
  }

  /**
   * 创建货品别名
   * @param {any} item
   * @param {number} idx
   */
  createGoodsAlias(item: any, idx: number): void {
    this.modal.create(DiscountGenerateTicketBargainGoodsDataEditComponent, { i: { id: 0, goods_alias: item.goods_name, spec_alias: item.goods_type } }, { size: 'md' }).subscribe((res) => {
      if (res) {
        this.goodsList.splice(idx, 1);
      }
    });
  }

  /**
   * 创建终端别名
   * @param {any} item
   * @param {number} idx
   */
  createTerminalAlias(item: any, idx: number): void {
    this.modal.create(DiscountGenerateTicketBargainTerminalDataEditComponent, { i: { id: 0, alias_name: item } }, { size: 'md' }).subscribe((res) => {
      if (res) {
        this.terminalList.splice(idx, 1);
      }
    });
  }
}
