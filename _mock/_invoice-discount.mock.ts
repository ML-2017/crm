import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

class InvoiceDiscountMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|50-150": 100,
                // 部门编码
                "dept_code|+1": [
                    '3223',
                    '3434',
                    '3453',
                    '3434',
                    '65656',
                ],
                // 部门名称
                "dept_name|+1": [
                    '湖南妇儿线',
                    '广东办事处',
                    '陕西办事处',
                    '山东办事处',
                    '四川办事处',
                ],
                // 客户ID
                "customer_id|500-10000": 10000,
                // 客户名称
                "customer_name|+1": [
                    '胡红兰',
                    '肖萍萍',
                    '邓璐舒',
                    '夏林',
                    '张永炳',
                ],
                // 余额
                "balance|500-10000": 10000,
                // 创建时间
                "createAt|+1": Mock.Random.datetime(),
                // 更新时间
                "updateAt|+1": Mock.Random.datetime(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let invoiceDiscountMock = new InvoiceDiscountMock();
export const invoiceDiscountRequest = {
    // 获取数据
    'GET /invoice_discount/list': (req: MockRequest) => { 
        return invoiceDiscountMock.list(req.queryString);
    },
    // 添加数据列表
    'POST /invoice_discount/add': (req: MockRequest) => {
        console.log(invoiceDiscountMock);
    },
    // 查看
    'GEt /invoice_discount/:id': (req: MockRequest) => {
        return invoiceDiscountMock.view(req.params.id);
    },
    // 保存数据
    'POST /invoice_discount/save/:id': (req: MockRequest) => {
        invoiceDiscountMock.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /invoice_discount/remove': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            invoiceDiscountMock.remove(req.queryString.id);
        }
    },
};