import { Component, OnInit, Input, OnChanges } from '@angular/core';
import { checkboxColumns } from './export-xlsx.interface';
import { XlsxService } from '@delon/abc';
import { _HttpClient } from '@delon/theme';
import { filter, clone, uniqBy } from 'lodash';
import { deepGet } from '../../../utils/utils-function';
import { ResponseListData } from '../../../interface/basis.interface';

@Component({
    selector: 'fs-export-xlsx',
    templateUrl: './export-xlsx.component.html',
    styleUrls: ['./export-xlsx.component.less'],
    host: {
        '[class.export-xlsx]': 'true'
    }
})

export class ExportXlsxComponent implements OnInit, OnChanges {
    /** 数据接口URL */
    @Input() url: string;
    /** 复选框一行列数 */
    @Input() checkboxSpanNum: number = 8;
    /** 复选框列描述 */
    @Input() columns: checkboxColumns[];
    /** 查询参数 */
    @Input() params: object;
    /** 导出文件名 */
    @Input() fileName: string = 'export file';
    /** 响应数据预处理 */
    @Input() resProcess: (item: any[]) => any[];
    /** 当前页码 */
    pi: number = 1;
    /** 导出数量 */
    ps: number = 100000;
    /** 原始数据 */
    data: any[];
    /** 显示 */
    visible: boolean;
    /** 下载状态 */
    loading: boolean = false;
    /** 选中的列数据 */
    selectedData: any[];
    allChecked = false;
    indeterminate = false;

    constructor(
        private _xlsx: XlsxService,
        private _http: _HttpClient) {}

    ngOnInit(): void {
        if (this.columns) {
            this.columns = uniqBy(this.columns, 'index').filter(v => !v['buttons']);
            this.selectedData = uniqBy(this.columns, 'index').map(m => m.index);
        }
        const body = document.querySelector('body');
        body.onclick = (el) => {
            this.visible = false;
        };
    }

    ngOnChanges(): void {
        this.columns.forEach((item) => {
            item.checked = true;
        });
        this.refreshStatus();
    }

    /** 导出.xlsx */
    download(): void {
        if (this.loading) return;
        this.loading = true;
        this.getData(() => {
            this.loading = false;
            this._xlsx.export({
                filename: `${this.fileName}.xlsx`,
                sheets: [
                    {
                        data: this.filterData(this.data),
                        name: this.fileName,
                    },
                ]
            });
        });
    }

    /** 选中数据变化回调 */
    onChange(values): void {
        this.selectedData = values;
        this.refreshStatus();
    }

    /**
     * 获取数据
     * @param {Function} callback
     */
    getData(callback?: Function) {
        const params = Object.assign(clone(this.params), { pi: this.pi, ps: this.ps });
        this._http.get(this.url, params).subscribe((res: ResponseListData) => {
            if (res.code === 0) {
                if (typeof this.resProcess === 'function') {
                    this.data = this.resProcess(res.data);
                } else {
                    this.data = res.data;
                }
                if (typeof callback === 'function') {
                    callback(res.data);
                }
            }
        });
    }

    /**
     * 筛选列标题
     */
    filterTitle(): string[] {
        const t: string[] = [];
        this.selectedData.forEach((field) => {
            t.push(filter(this.columns, (obj: checkboxColumns) => {
                return obj.index === field;
            }).map(m => m.title));
        });
        return t;
    }

    /**
     * 导出数据筛选
     * @param { any[] } items
     */
    filterData(items: any[]): any[] {
        const arr: any[] = [this.filterTitle()];
        items.forEach((obj) => {
            arr.push(this.selectedData.map((m) => {
                return deepGet(obj, m);
            }));
        });
        return arr;
    }

    /** 展开 */
    deploy(e): void {
        e.stopPropagation();
        if (!this.loading) {
            this.visible = !this.visible;
        }
    }

    refreshStatus(): void {
        const allUnChecked = this.columns.every(value => !value.checked);
        this.allChecked = this.columns.every(value => value.checked === true);
        this.indeterminate = !this.allChecked && !allUnChecked;
    }

    /** 全选 */
    checkAll(value: boolean): void {
        this.columns.forEach(item => {
            item.checked = value;
        });
        this.refreshStatus();
    }
}
