import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep, chunk, remove, isEmpty, find } from 'lodash';
const Mock = require('mockjs');

interface PostMockData extends BaseMock {

}
class PostMock extends BaseMock {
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
                "express|+1": [
                    { code: 402202925664, name: '申通', date: '2016-12-13'},
                    { code: 402202925657, name: '申通', date: '2016-12-13'},
                    { code: 402202925665, name: '申通', date: '2016-12-13'},
                    { code: 402203064405, name: '申通', date: '2016-12-13'},
                ],
                "consignee|+1": [
                    { name: '湖南博瑞新特药有限公司', address: '长沙市雨花区桔园路7号城开大厦3148号', iphone: '15074966598' },
                    { name: '湖南新阳光医药有限公司', address: '湖南省长沙市天心区黄土岭230号湖南新阳光医药有限公司201室', iphone: '13975896056' },
                    { name: '常德明德医药有限公司', address: '常德市桃园县青林乡青林村漳江创业园', iphone: '13973620080' },
                    { name: '湖南润阳医药有限公司', address: '长沙市岳麓区银盆领31号', iphone: '13873120192' },
                ],
                "weight|+1": [
                    "首重",
                ],
                "memo|+1": [
                    "戴彩连",
                    "所有彩页+目录",
                    "出库单",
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

let post = new PostMock();
export const PostRequest = {
    // 获取数据
    'GET /marketing/post': (req: MockRequest) => { 
        return post.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/post/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/post/:id': (req: MockRequest) => {
        return post.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/post/:id': (req: MockRequest) => {
        post.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/post': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            post.remove(req.queryString.id);
        }
    },
};