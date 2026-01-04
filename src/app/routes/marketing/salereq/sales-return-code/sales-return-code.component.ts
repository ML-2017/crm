import { Component, OnInit, Input, Injector } from '@angular/core';
import { NzModalRef, UploadFile } from 'ng-zorro-antd';
import { TransfersService } from '../../../../service/transfers.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { XlsxService } from '@delon/abc'; // angular9以下引用这个
import { ControlOutline } from '@ant-design/icons-angular/icons';
import { SalereqService } from '../../../../service/salereq.service';
import { NzMessageService } from 'ng-zorro-antd';
import { NzModalService } from 'ng-zorro-antd/modal';

//addTerminal

@Component({
  selector: 'app-marketing-salereq-sales-return-code',
  templateUrl: './sales-return-code.component.html',
})
export class MarketingSalereqSalesReturnCodeComponent extends BaseForm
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
  record: any = {};
  originalData = []
  codeData = '';
  isLoadingOne = false;
  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public transfersService: TransfersService,
    private xlsx: XlsxService,
    private _salereqService: SalereqService,
    private _message: NzMessageService,
    private modalService: NzModalService
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.drug_code_list_count > 0) {
      this._salereqService.getDrugCodeList(this.record.id).subscribe(res => {
        let list = []
        res.data.forEach(ele => {
          list.push(ele.drug_code)
        });
        this.originalData = list
        this.codeData = list.join('\n');
      });
    }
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
      this.originalData = data1
      this.codeData = data1.join('\n');
    } else {
      this._message.info('表格格式不正确,请上传.xlsx或者.xls格式!');
    }
  }
  beforeUpload = (file: File): boolean => {
    this.getExcelData(file);
    return false;
  };

  save() {
    if (this.codeData) {
      let list = this.codeData.split('\n')
      let notCode = []
      const reg = /^8\d{19}$/;
      list.forEach(ele => {
        if (!reg.test(ele)) {
          notCode.push(ele)
        }
      });
      if (notCode.length > 0) {
        this.modalService.info({
          nzTitle: '以下监管码错误,请修改后上传!',
          nzContent: `<p>${notCode.join(',')}</p>`,
          nzOnOk: () => { }
        });
        return
      }
      if (Math.abs(this.record.quantity) != list.length) {
        this.modalService.info({
          nzTitle: '发货数量与监管码数量不一致，请确定是否保存？',
          nzOnOk: () => {
            this.submit();
          }
        });
        return
      }
      this.submit();
    } else {
      this.modalService.info({
        nzTitle: '监管码将被清空，请确定是否保存？',
        nzOnOk: () => {
          this.submit();
        }
      });
    }

  }
  submit() {
    this.isLoadingOne = true;
    let codeList = Array.from(new Set(this.codeData.split('\n')));
    let params = {
      sale_request_dtl_id: this.record.id,
      code_list: codeList.join(','),
    };
    this._salereqService.addDrugCode(params).subscribe(res => {
      if (res.code === 0) {
        this.close()
        this.isLoadingOne = false;
      } else {
        this.isLoadingOne = false;
      }
    });
  }
  close() {
    this.modal.destroy(true);
  }
}
