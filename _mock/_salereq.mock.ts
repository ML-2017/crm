import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep, chunk, remove, isEmpty, find } from 'lodash';
const Mock = require('mockjs');

interface SalereqMockData extends BaseMock {

}
class SalereqMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "factory|+1": [
                    "FS",
                    "SH",
                ],
                "status|+1": [
                  "片区经理已审核",
                  "制单人未提交",
                  "中心稽核专员已审核ERP未接收",
                  "已送审待审核",
                ],
                "send_goods|+1": [
                    "已发货",
                    "待发货",
                ],
                "verification|+1": [
                    "",
                ],
                "customer_name|+1": [
                    "13912 刘颖",
                    "1483 彭蓉",
                    "2880 李晓梅",
                    "10017 张立功",
                ],
                "distribution_company|+1": [
                    "青海新隆医药有限责任公司",
                    "湖南津湘药业有限公司",
                    "贵州康心药业有限公司",
                    "汕头市国瑞新特药批发站",
                ],
                "consignee|+1": [
                    "青海新隆医药有限责任公司",
                    "湖南津湘药业有限公司",
                    "贵州康心药业有限公司",
                    "汕头市国瑞新特药批发站",
                ],
                "department|+1": [
                    "KA事业部",
                    "湖南骨科线",
                    "重庆办事处",
                    "广东办事处",
                ],
                "total_price|+1": [
                    "19,376.000",
                    "205,440.000",
                    "12,640.000",
                    "48,084.000",
                ],
                "detail|1-60": [detail],
                "createAt|+1": [
                    "刘进 2018-11-29 14:11:37",
                    "孙花魁 2018-11-29 14:14:39",
                    "向琴文 2018-11-29 14:09:56",
                    "蒋艳丽 2018-11-29 14:09:31",
                ],
                "updateAt|+1": [
                    "刘进 2018-11-29 14:11:37",
                    "孙花魁 2018-11-29 14:14:39",
                    "向琴文 2018-11-29 14:09:56",
                    "蒋艳丽 2018-11-29 14:09:31",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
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

/** 商品 */
function detail(): any {
    return {
        id: (Math.random() * 100).toFixed(0),
        name: '#174 头孢克肟片',
        rule: '50mg×18片/板×1板/盒×400盒/件',
        unit_price: (Math.random() * 600).toFixed(),
        settlement_price: (Math.random() * 200).toFixed(),
        number: (Math.random() * 1000).toFixed(),
        package: (Math.random() * 60).toFixed(),
        total_price: (Math.random() * 1000).toFixed(),
        discount: (Math.random() * 1000).toFixed(),
        value: (Math.random() * 2000).toFixed(),
        lot_number: (Math.random() * 1000).toFixed(),
    }
}

let salereq = new SalereqMock();
export const salereqRequest = {
    // 获取数据
    'GET /marketing/salereq': (req: MockRequest) => { 
        // debugger;
        return salereq.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/salereq/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/salereq/:id': (req: MockRequest) => {
        return salereq.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/salereq/:id': (req: MockRequest) => {
        salereq.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/salereq': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            salereq.remove(req.queryString.id);
        }
    },
};