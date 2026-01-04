import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep, remove, isEmpty, find, chunk } from 'lodash';
const Mock = require('mockjs');

interface SaleagreementMockData extends BaseMock {

}
class SaleagreementMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "attachment": this.imagesList(10),
                "agno|+1": [
                    "FS-HZ-TJ-2018-001",
                    "FS-ZDHT-2018-3376",
                    "FS-LNB-HT-2018-0040",
                    "FS-HZHBBXY-2018-004",
                ],
                "customer_name|+1": [
                    "刘颖",
                    "彭蓉",
                    "李晓梅",
                    "张立功",
                ],
                "cover_area|+1": [
                    "天津",
                    "全国",
                    "江苏省代临床",
                    "湖南省代临床",
                ],
                "settle_type|+1": [
                    "款到发货",
                    "授信",
                ],
                "supplementary_provision|+1": [
                    "FS-HZ-HBBXY-2018-004-A01",
                    "无",
                ],
                "begin_date|+1": Mock.mock('@date'),
                "end_date|+1": Mock.mock('@date'),
                "sign_date|+1": Mock.mock('@date'),
                "create_user|+1": [
                    "刘进",
                    "孙花魁",
                    "向琴文",
                    "蒋艳丽",
                ],
                "update_user|+1": [
                    "刘进",
                    "孙花魁",
                    "向琴文",
                    "蒋艳丽",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }

    imagesList(num: number): string[] {
        let src: any[] = [];
        for(let i=0; i<num; i++) {
            src.push({img: Mock.Random.dataImage('2000x2000', `图${i}`), title: `这张是图${i}`});
        }
        return src;
    }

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
        let data: any[] = this._originData.filter(v => v.id == id);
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
    save(id: number, item: any): void {
        let o = find(this._originData, f => f.id == id);
        if(o) {
            this._originData.forEach((v, key) => {
                if(v.id == id) {
                    this._originData[key] = item;
                }
            });
        } else {
            this._originData.unshift(item);
        }
        
    }
}

let saleagreement = new SaleagreementMock();
export const SaleagreementRequest = {
    // 获取数据
    'GET /marketing/saleagreement': (req: MockRequest) => { 
        // debugger;
        return saleagreement.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/saleagreement/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/saleagreement/:id': (req: MockRequest) => {
        return saleagreement.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/saleagreement/:id': (req: MockRequest) => {
        saleagreement.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/saleagreement': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            saleagreement.remove(req.queryString.id);
        }
    },
};