import { Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseListData } from '../../interface/basis.interface';

export class PaginationModel {
    /** HTTP */
    private _http: _HttpClient;
    /** 请求地址 */
    url: string = '';
    /** 当前页码 */
    private _pi: number = 1;
    /** 每多少条 */
    private _ps: number = 10;
    /** 总条数 */
    private _total: number = 0;
    /** 数据 */
    private _data: any[] = [];
    /** 页面是否加载中 */
    private _loading: boolean = false;

    constructor(private _baseInjector: Injector) {
        this._http = this._baseInjector.get(_HttpClient);
        setTimeout(() => {
            this.loadData();
        });
    }

    get loading(): boolean {
        return this._loading;
    }

    get pi(): number {
        return this._pi;
    }

    get ps(): number {
        return this._ps;
    }

    get total(): number {
        return this._total;
    }

    get data(): any[] {
        return this._data;
    }

    set sourceData(data: any[]) {
        this._data = data;
    }

    /**
     * 页码改变时
     * @param {number} pi 页码
     */
    piChange(pi: number): void {
        this._pi = pi;
        this.loadData();
    }

    /**
     * 当页数改变时
     * @param {number} ps 页数
     */
    psChange(ps: number): void {
        this._ps = ps;
    }

    /**
     * 返回数据回调
     * @param {any[]} data
     * @returns {any[]}
     */
     resProcess(data: any[]): any[] {
       return data;
     }

    /**
     * 数据加载
     * @param {string} url 请求地址
     * @param {any} params 请求参数
     */
    loadData(params: any = {}): void {
        params.pi = this._pi;
        params.ps = this._ps;
        this._loading = true;
        this._http.get(this.url, params).subscribe((res: ResponseListData) => {
            this._loading = false;
            if (res.code === 0) {
                this._total = res.count;
                this._data = this.resProcess(res.data);
            }
        });
    }
}
