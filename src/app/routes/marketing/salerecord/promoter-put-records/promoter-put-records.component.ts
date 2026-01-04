import { Component, OnInit, Input, Injector } from '@angular/core';
import { NzModalRef, UploadFile } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { BaseForm } from '../../../base-form';
import { XlsxService } from '@delon/abc'; // angular9以下引用这个
import { SaleRecordService } from '../../../../service/salerecord.service';
import { NzMessageService } from 'ng-zorro-antd';
import { RepeatNoticeForm } from '../../../../interface/from.interface';
import { NzModalService } from 'ng-zorro-antd';
import { first } from 'lodash';
@Component({
  selector: 'app-marketing-salerecord-payee-edit',
  templateUrl: './promoter-put-records.component.html',
})
export class MarketingSalerecordPromoterPutRecordsComponent extends BaseForm
  implements OnInit {
  /** 文件列表 */
  /** 接受上传文件类型 */
  @Input() accept: string =
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel';
  /** 限制文件类型 */
  @Input() fileType: string;
  /** 上传数量 */
  @Input() limit: number = 1;
  /** 限制文件大小 */
  @Input() size: number = 0;
  /** 是否支持多选文件 */
  @Input() multiple: boolean = false;
  /** 文件列表 */
  fileList: UploadFile[] = [];
  main: any = {};
  masterRecord: any = {};
  terminal_list = '';
  resultData: any = [];
  isLoading = false;
  progress = 0;
  exportParams: {};
  exportUrl: string = '/sale_record/dtl/terminal/export_error_terminal';
  current: number = 0;
  terminal_data: any = [];
  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public transfersService: TransfersService,
    private xlsx: XlsxService,
    private _saleRecordService: SaleRecordService,
    private _message: NzMessageService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.exportParams = {
      sale_record_dtl_id: this.main.id,
    };
  }
  // 获取Excel内容
  async getExcelData(file: File) {
    if (file.name.indexOf('.xlsx') != -1 || file.name.indexOf('.xls') != -1) {
      const data = [];
      const data1 = [];
      await this.xlsx.import(file).then(res => {
        data.push(res);
      });
      if (data[0].Sheet1) {
        data[0].Sheet1.forEach(ele => {
          data1.push(ele[0]);
        });
      } else {
        this._message.info('请将数据放在第一个Sheet页(Sheet1)');
        return
      }
      this.terminal_list = data1.join('\n');
    } else {
      this._message.info('表格格式不正确,请上传.xlsx或者.xls格式!');
    }
  }
  beforeUpload = (file: File): boolean => {
    this.getExcelData(file);
    return false;
  };
  /** 下一步 */
  next() {
    const terminal_list = Array.from(new Set(this.terminal_list.split('\n').map(item => item.trim()).filter(item => item)));
    this.isLoading = true;
    this.current = 1;
    this.progress = 0;
    this.terminal_data = [];

    const totalBatches = Math.ceil(terminal_list.length / 5);
    const processBatch = (index: number) => {
      if (index < totalBatches) {
        const batch = terminal_list.slice(index * 5, (index + 1) * 5);
        this._saleRecordService.getBatchConfirmList({ terminal_list: batch }).subscribe(res => {
          if (res.code === 0) {
            Object.keys(res.data).forEach(key => {
              const item = res.data[key];
              item.terminal_list.forEach((terminal, idx) => {
                terminal.check = idx === 0;
              });
            });

            this.terminal_data = this.terminal_data.concat(res.data);
            this.progress = Math.floor(((index + 1) / totalBatches) * 100);
            processBatch(index + 1); // 处理下一个批次
          } else {
            this.isLoading = false; // 处理错误情况
          }
        });
      } else {
        this.isLoading = false; // 所有请求完成
        this._message.success('终端导入完毕~');
      }
    };

    processBatch(0); // 开始处理第一个批次
  }
  /** 上一步 */
  pre() {
    this.current = 0;
  }
  /** 刷新终端 */
  refreshTerminal(data: any) {
    const terminal_list = [data.terminal_name]
    this.isLoading = true;
    this._saleRecordService.getBatchConfirmList({ terminal_list: terminal_list }).subscribe(res => {
      if (res.code === 0) {
        const item = first(res.data);
        item.terminal_list.forEach((terminal, idx) => {
          terminal.check = idx === 0;
        });
        data.terminal_list = item.terminal_list;
        this.isLoading = false;
        this._message.success('刷新成功~');
      } else {
        this.isLoading = false;
        this._message.error(res.msg);
      }
    });
  }

  /** 检查是否存在终端, 有返回[true], 没有返回[false] */
  get isIncludeTerminal(): boolean {
    return this.terminal_data.some(item => item.terminal_list.some(terminal => terminal.check === true));
  }

  save() {
    if (this.main.specific_terminal == 1) {
      const ids = this.terminal_data
        .flatMap(item => item.terminal_list)
        .filter(terminal => terminal.check)
        .map(terminal => terminal.id);
      let item: RepeatNoticeForm = {
        goods_id: this.main.goods_id,
        terminal_ids: ids
      }
      this._saleRecordService.getDiffrentSaleRecords(this.masterRecord.id, item).subscribe(res => {
        if (res.code === 0) {
          if (res.data.sale_records.length > 0) {
            let sale_records = res.data.sale_records.map(item => item).join(',');
            let terminal_names = res.data.terminal_names.map(item => item).join(',');
            this._modalService.confirm({
              nzTitle: `提醒`,
              nzContent: `新增的终端（${terminal_names}）在备案表（${sale_records}）已备案，且推广人不一样，请确认是否继续添加？`,
              nzCancelText: '取消',
              nzOkText: '确认',
              nzOnOk: () => {
                this.sub()
              }
            });
          } else {
            this.sub()
          }
        }
      });
    } else {
      this.sub();
    }
  }


  /** 确认备案终端 */
  sub() {
    const ids = this.terminal_data
      .flatMap(item => item.terminal_list)
      .filter(terminal => terminal.check)
      .map(terminal => terminal.id);
    this.isLoading = true;
    let params = {
      sale_record_dtl_id: this.main.id,
      terminal_id_list: ids,
    };
    this._saleRecordService.addTerminal(params).subscribe(res => {
      if (res.code === 0) {
        this.current = 2;
        this.resultData = res.data;
        this.isLoading = false;
      } else {
        this.isLoading = false;
      }
    });
  }
  close() {
    this.modal.destroy(true);
  }
}
