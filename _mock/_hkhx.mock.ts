import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface VerificationMockData extends BaseMock {

}
class VerificationMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "type|+1": [
                    "电汇",
                ],
                "code_id|+1": [
                    {text: "电汇认款单", id: "150230"},
                    {text: "电汇认款单", id: "143976"},
                    {text: "电汇认款单", id: "149943"},
                    {text: "电汇认款单", id: "146829"},
                ],
                "requisition|+1": [
                    "382202",
                    "381843",
                    "381824",
                    "380514",
                    "376545",
                ],
                "invoice_num|+1": [
                    "0000320377",
                    "0000320024",
                    "0000320059",
                    "0000318792",
                ],
                "invoice_code|+1": [
                    "442783 114137",
                    "442311 113715",
                    "442365 113748",
                    "439378 111809",
                    "433916 106361",
                ],
                "price|+1": [
                    "14,352.00",
                    "14,352.00",
                    "21,664.50",
                    "34,210.40",
                    "42,735.00",
                ],
                "create_user|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                "update_user|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let verification = new VerificationMock();
export const VerificationRequest = {
    // 获取数据
    'GET /recognition/verification': (req: MockRequest) => { 
        // debugger;
        return verification.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/verification/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/verification/:id': (req: MockRequest) => {
        return verification.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/verification/:id': (req: MockRequest) => {
        verification.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/verification': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            verification.remove(req.queryString.id);
        }
    },
};