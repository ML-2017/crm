import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { UploadFile } from 'ng-zorro-antd/upload';
import { TableBasis } from '../../table-basis';
import { FlowService } from '../../../service/flow.service';
import Handsontable from 'handsontable';
import { registerAllModules } from 'handsontable/registry';
import * as XLSX from 'xlsx';
import { NzModalService } from 'ng-zorro-antd';

@Component({
  selector: 'app-flow-import',
  templateUrl: './import.component.html',
  styleUrls: ['./import.component.less'],
})
export class FlowImportComponent extends TableBasis implements OnInit {
  url: string = '/alias/flow_record/getImportList?type=1';
  /** 下载模板地址 */
  tempUrl: string = '/alias/flow_record/downloadTpl';
  /** 上传的文件 */
  uploadFileList: UploadFile[] = [];
  /** 导入按钮 loading */
  uploadLoading: boolean;
  /** 导入结果提示 */
  fruitMsg: string = null;
  /** 导入失败结果 */
  downloadFailList: any[] = [];
  /** 上传的图片列表 */
  uploadImageList: UploadFile[] = [];
  /** AI分析 loading */
  aiAnalysisLoading: boolean;
  /** AI分析 进度条 */
  aiAnalysisPercent: number = 0;
  /**表格类*/
  hot: Handsontable;
  /**表格数据*/
  hotData: any[][] = [];

  activeIndex: number = 0;
  // 原始合并单元格
  oringinalMerges: any[] = [];
  // 合并单元格
  mergeCells: any[] = [];

  aiParam: any = null;

  @ViewChild('exportTpl', { static: true }) exportTpl: TemplateRef<any>;

  orinTableSetting: any = {
    rowHeaders: true,
    colHeaders: true,
    height: 'auto',
    fillHandle: true,
    copyPaste: true,
    contextMenu: {
      items: {
        row_above: { name: '上方插入行' },
        row_below: { name: '下方插入行' },
        col_left: { name: '左侧插入列' },
        col_right: { name: '右侧插入列' },
        remove_row: { name: '删除选中行' },
        remove_col: { name: '删除选中列' },
        copy: { name: '复制' },
        cut: { name: '剪切' },
        paste: { name: '粘贴（ctrl+v）', disabled: true },
        undo: { name: '撤销' },
        redo: { name: '恢复' },
        mergeCells: { name: '合并/拆分单元格' },
      },
    },
    licenseKey: 'non-commercial-and-evaluation', // for non-commercial use only
  };

  columns: STColumn[] = [
    { title: '区域经理', index: 'manager_name' },
    { title: '部门名称', index: 'dept_name' },
    { title: '业务员', index: 'operator_name' },
    { title: '商业公司', index: 'company' },
    { title: '终端名称', index: 'terminal_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    { title: '货品单位', index: 'goods_unit' },
    { title: '生产厂家', index: 'manufacturer' },
    { title: '生产日期', index: 'product_date' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售单价', index: 'sale_price' },
    { title: '销售数量', index: 'sale_number' },
    { title: '销售金额', index: 'sale_total_price' },
    { title: '导入日期', index: 'created_at' },
    { title: '发货单号', index: 'fhd_no' },
    { title: '销售申请单', index: 'sale_request_no' },
    { title: '状态', index: 'status' },
  ];

  constructor(private _injector: Injector, private _flowService: FlowService, private _modal: NzModalService,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.fruitMsg = this.params.file_key
      ? localStorage.getItem('flow_import_msg')
      : null;

    registerAllModules();

    const container = document.querySelector('#example');

    this.hot = new Handsontable(container, {
      data: this.hotData,
      mergeCells: this.mergeCells,
      ...this.orinTableSetting,
    });

    this.hot.addHook('afterMergeCells', (cellRange, mergeParent, auto) => {
      const newMerge = {
        e: { r: cellRange.to.row, c: cellRange.to.col },
        s: { r: cellRange.from.row, c: cellRange.from.col },
      };
      this.oringinalMerges.push(newMerge);
    });

    this.hot.addHook('afterUnmergeCells', (cellRange, auto) => {
      for (let i = this.oringinalMerges.length - 1; i >= 0; i -= 1) {
        const merge = this.oringinalMerges[i];
        if (
          merge.s.r === cellRange.from.row &&
          merge.s.c === cellRange.from.col &&
          merge.e.r === cellRange.to.row &&
          merge.e.c === cellRange.to.col
        ) {
          this.oringinalMerges.splice(i, 1);
          break;
        }
      }
    });

    this.hot.addHook('afterChange', (changes, source) => {
      if (changes) {
        changes.forEach(([row, col, oldValue, newValue]) => {
          if (col === 5 || col === 6) {
            const rowData = this.hot.getDataAtRow(row);
            const a = Number(rowData[5]) || 0;
            const b = Number(rowData[6]) || 0;
            const newC = Number((a * b).toFixed(2)).toString();

            this.hot.setDataAtCell(row, 7, newC);
          }
        });
      }
    });
  }

  /**
   * 上传前的钩子
   * @param {UploadFile} file
   */
  beforeUpload = (file: UploadFile): boolean => {
    if (!this.uploadFileList.map(m => m.name).includes(file.name)) {
      this.uploadFileList.push(file);
    }
    return false;
  };

  beforeUploadImage = (file: UploadFile): boolean => {
    if (!this.uploadImageList.map(m => m.name).includes(file.name)) {
      this.uploadImageList.push(file);
      this.aiParam = new FormData();
      this.aiParam.append('file', this.uploadImageList[0] as any);
    }
    return false;
  };

  /**
   * 删除已选文件
   * @param {UploadFile} file
   */
  removeFile = (file: UploadFile): void => {
    const idx = this.uploadFileList.map(m => m.uid).indexOf(file.uid);
    this.uploadFileList.splice(idx, 1);
  };

  removeImage = (file: UploadFile): void => {
    const idx = this.uploadImageList.map(m => m.uid).indexOf(file.uid);
    this.uploadImageList.splice(idx, 1);
    this.clearTable();
  };

  /**
   * 开始导入
   */
  importFlow = () => {
    this.uploadLoading = true;
    const formData = new FormData();
    this.uploadFileList.forEach(file => {
      formData.append('files[]', file as any);
    });
    this._flowService.flowRecordImport(formData).subscribe(
      res => {
        this.uploadLoading = false;
        if (res.code === 0) {
          this.fruitMsg = res.msg;
          this.reload();
          this.uploadFileList = [];
          this.downloadFailList = res.data.url;
          localStorage.setItem('flow_import_msg', this.fruitMsg);
        }
      },
      () => {
        this.uploadLoading = false;
        this.errorService.message.error('导入失败');
      },
    );
  };

  hideAnalysisTable = (): boolean => {
    if (this.activeIndex === 0 || this.aiAnalysisLoading) {
      return true;
    }
    return this.hotData.length === 0;
  };

  // 计算销售金额
  calcTotalPrice = (arr: any[][]): any[][] => {
    const res: any[][] = arr.concat();
    for (let i = 1; i < res.length; i += 1) {
      // 去除前后的空格
      if (res[i][5]) {
        res[i][5] = String(res[i][5]).trim();
      }
      if (res[i][6]) {
        res[i][6] = String(res[i][6]).trim();
      }
      if (res[i][5] && res[i][6]) {
        res[i][7] = Number(res[i][5]) * Number(res[i][6]);
        //保留两位小数
        res[i][7] = res[i][7].toFixed(2);
        //去掉末尾的0
        res[i][7] = parseFloat(res[i][7]).toString();
      }
    }
    return res;
  };

  loadExcelForTest = (file: any) => {
    const reader = new FileReader();
    reader.onload = () => {
      const data = new Uint8Array(reader.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0]; // 获取第一个工作表名
      const worksheet = workbook.Sheets[sheetName];
      // 转换为 JSON 数据（支持表头自动映射）
      const jsonData: any[][] = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
      });
      let maxLen = 0;
      jsonData.forEach((item: any[]) => {
        maxLen = Math.max(maxLen, item.length);
      });
      while (jsonData[0].length < maxLen) {
        jsonData[0].push('');
      }
      this.oringinalMerges = worksheet['!merges'] ? worksheet['!merges'] : [];
      this.mergeCells = this.oringinalMerges.map(item => {
        return {
          row: item.s.r,
          col: item.s.c,
          rowspan: item.e.r - item.s.r + 1,
          colspan: item.e.c - item.s.c + 1,
        };
      });
      this.hotData = this.calcTotalPrice(jsonData);
      this.updateTable();
    };
    reader.readAsArrayBuffer(file as any);
  };

  aiAnalysis = () => {
    this.aiAnalysisLoading = true;
    this.aiAnalysisPercent = 0;
    this._flowService.aiAnalysis(this.aiParam).subscribe(
      res => {
        this.aiAnalysisLoading = false;
        this.loadExcelForTest(res);
      },
      () => {
        this.aiAnalysisLoading = false;
        this.errorService.message.error('识别失败');
      },
      () => {
        this.aiAnalysisLoading = false;
      },
    );

    const interval = setInterval(() => {
      if (this.aiAnalysisPercent >= 100 || !this.aiAnalysisLoading) {
        clearInterval(interval);
      }
      this.aiAnalysisPercent += Math.random() * 3 + 1; // 随机增加1-4%
      this.aiAnalysisPercent = Number(
        Math.min(this.aiAnalysisPercent, 99.9).toFixed(1),
      );
    }, 200); // 每200ms更新一次进度
  };

  updateTable = () => {
    this.hot.updateSettings({
      data: this.hotData,
      mergeCells: this.mergeCells,
      ...this.orinTableSetting,
    });
  };

  clearTable = () => {
    this.hotData = [];
    this.mergeCells = [];
    this.updateTable();
  };

  importFlowImage = () => {
    this.uploadLoading = true;

    const res = this.hot.getData().concat();
    const ws = XLSX.utils.aoa_to_sheet(res);
    // 导出表格保存合并信息
    ws['!merges'] = this.oringinalMerges;
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    // 生成 ArrayBuffer 或 Uint8Array
    const fileData = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
    // 转换为 Blob 对象
    const blob = new Blob([fileData], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const file = new File(
      [blob],
      this.uploadImageList[0].name.split('.')[0] + '.xlsx',
      {
        type: blob.type,
      },
    );
    // 此时可操作 File，例如上传到服务器：
    const formData = new FormData();
    formData.append('files[]', file as any);
    this._flowService.flowRecordImport(formData).subscribe(
      res => {
        this.uploadLoading = false;
        if (res.code === 0) {
          this.fruitMsg = res.msg;
          this.reload();
          this.uploadImageList = [];
          this.clearTable();
          localStorage.setItem('flow_import_msg', this.fruitMsg);
        }
      },
      () => {
        this.uploadLoading = false;
        this.errorService.message.error('导入失败');
      },
    );
  };

  /**
   * 跳转流向数据清洗
   * @param {string} path
   */
  goStep = path => {
    this.router.navigateByUrl(`/flows/${path}`);
  };

  /**下载失败文件弹窗 */
  openFailWindow() {
    this._modal.confirm({
      nzTitle: '失败文件列表',
      nzIconType: 'ordered-list',
      nzWidth: 600,
      nzBodyStyle: {
        padding: '20px',
      },
      nzContent: this.exportTpl,
      nzOkText: '关闭',
      nzCancelText: null,
      nzOnOk: () => { },
      nzOnCancel: () => { },
    });
  }
}
