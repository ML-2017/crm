import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep, find, chunk, isEmpty, remove } from 'lodash';
const Mock = require('mockjs');

interface DrugstorenetMockData extends BaseMock {

}
class DrugstorenetMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_name|+1": [
                    "刘颖",
                    "彭蓉",
                    "李晓梅",
                    "张立功",
                ],
                "other_company|+1": [
                    "山东九州通医药有限公司",
                    "重庆俊亮泽昊医药有限公司",
                    "安康市振兴实业集团秦巴药材有限公司",
                    "海南博大制药厂",
                ],
                "drug_store_name|+1": [
                    "哈尔滨市建国医药连锁有限公司 黑龙江省 / 哈尔滨市 / 道里区",
                ],
                "status|+1": [
                    "已进店",
                    "未进店",
                ],
                "cover_area|+1": [
                    "哈尔滨地区",
                    "邦健医药连锁",
                    "东莞国药连锁",
                    "好生堂",
                ],
                "direct_amount|+1": [
                    "是",
                    "否",
                ],
                "join_amount|+1": [
                    "是",
                    "否",
                ],
                "update_at|+1": Mock.mock('@date'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }

    imagesList(num: number): string[] {
        let src: string[] = [];
        for(let i=0; i<num; i++) {
            src.push(Mock.Random.dataImage('2000x2000', `图${i}`));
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

let drugstorenet = new DrugstorenetMock();
export const DrugstorenetRequest = {
    // 获取数据
    'GET /marketing/drugstorenet': (req: MockRequest) => { 
        return drugstorenet.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/drugstorenet/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/drugstorenet/:id': (req: MockRequest) => {
        return drugstorenet.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/drugstorenet/:id': (req: MockRequest) => {
        drugstorenet.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/drugstorenet': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            drugstorenet.remove(req.queryString.id);
        }
    },
};