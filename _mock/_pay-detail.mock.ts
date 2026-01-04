import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PayDetailMockData extends BaseMock {

}
class PayDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|+1": 100,
                // 日期
                "date|+1": [
                    Mock.Random.date(),
                    Mock.Random.date(),
                    Mock.Random.date(),
                ],
                // 摘要
                "desc|+1": [
                    '材料其他出库（样品（包材）出库）2001.66元',
                    '成品其他出库单 （样品（产成品）出库）25.53元',
                    '2020.2月勇达速递费用',
                    '2020年2月邮政快递费用',
                ],
                // 支出金额
                "amount_paid|+1": [
                    442660,
                    442659,
                    442658,
                    442657,
                ],
                // 备注
                "memo|+1": [
                    '公司承担首营资料320元，部门承担发货袋95元',
                    '部门承担发货袋95元',
                    '计提3月（2.26-3.31）19443元',
                    '成品其他出库单',
                ],
                // 操作权限
                "_auth": {
                    edit: true,
                    delete: true,
                },
              },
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
}

let payDetail = new PayDetailMock();
export const PayDetailRequest = {
    // 获取数据
    'GET /pay/detail/list': (req: MockRequest) => { 
        // debugger;
        return payDetail.list(req.queryString);
    },
    // 添加数据列表
    'POST /pay/detail/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /pay/detail/:id': (req: MockRequest) => {
        return payDetail.view(req.params.id);
    },
    // 保存数据
    'POST /pay/detail/:id': (req: MockRequest) => {
        payDetail.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /pay/detail': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payDetail.remove(req.queryString.id);
        }
    },
};