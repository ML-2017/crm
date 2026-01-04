import { MockStatusError } from '@delon/mock';
import { chunk, isEmpty, remove, find, first } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock


export class BaseMock {
    protected _originData: any[];
    protected _allData: any[];

    constructor() {}
    factoryData = {
        data: [],
        links: { first: '', last: '', next: '', prev: '' },
        meta: { 
            current_page: 1,
            from: 1,
            last_page: 1,
            path: '',
            per_page: '10',
            to: 7,
            total: 7,
        },
    };

    /**
     * 获取列表
     * @param {pi: number, ps: number} query 
     */
    list(query: {pi: number, ps: number}): any {
        this._allData = this._originData; // 每次查询重新赋值
        let count: number = this._originData.length,
            data: any = chunk(this._allData, query.ps);
        if(!isEmpty(query)) {
            return {
                code: 0,
                count: count,
                data: data[query.pi-1],
                msg: 'success',
            };
        } else {
            return {
                code: 0,
                count: 0,
                data: [],
                msg: 'success',
            }
        }
    }

    /**
     * 查看
     * @param {number} id 
     */
    view(id: number): any {
        let data: any[] = first(this._originData.filter(v => v.id == id));
        return {
            code: 0,
            count: data.length,
            data: data,
            msg: 'success'
        };
    }

    /**
     * 删除
     * @param {number} id 
     */
    remove(ids: string[]): void {
        ids.forEach(id => {
            remove(this._originData, v => v.id === parseInt(id));
        });
    }
    
    /**
     * 保存
     * @param {number} id 
     * @param {any} item
     */
    save(id: number, item: any): any {
        let o = find(this._originData, f => f.id == id);
        if(o) {
            this._originData.forEach((v, key) => {
                if(v.id == id) {
                    this._originData[key] = item;
                }
            });
        } else {
            debugger
            this._originData.unshift(item);
        }
    }
}

export const baseRequest = {
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
}