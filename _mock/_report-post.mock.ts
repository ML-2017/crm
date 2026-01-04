import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface ReportPostMockData extends BaseMock {

}
class ReportPostMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 快递公司
                "express|+1": [
                    44,
                    41,
                ],
                // 快递公司名称
                "express_company_name|+1": [
                    '申通',
                    'EMS',
                ],
                // 快递单号
                "express_code|+1": [
                    '402202925664',
                    '402202925657',
                    '402202925665',
                    '402203064405',
                ],
                // 客户
                "customer|+1": [
                    '539',
                    '445',
                    '2108',
                ],
                // 客户名称
                "customer_name|+1": [
                    '梁韬',
                    '刘虹',
                    '蒋莫畏',
                ],
                // 邮寄日期
                "post_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 收件人
                "consignee|+1": [
                    '湖南博瑞新特药有限公司',
                    '湖南新阳光医药有限公司',
                    '常德明德医药有限公司',
                ],
                // 通知客户
                "inform_customer|+1": [
                    '-',
                ],
                // 文档类型
                "document_type|+1": [
                    '发票',
                    '首营',
                    '资料',
                ],
                // 相关单据
                "related_documents|+1": [
                    '02014674',
                    '02014719',
                    '02014727',
                ],
                // 其他备注
                "remark|+1": [
                    '-',
                    '铭德医药',
                    '湘东红润',
                ],
                // 创建ID
                "created_id|+1": [
                    5,
                    65,
                    546,
                ],
                // 创建人
                "created_user|+1": [
                    '丁海艳',
                    '蹇常荣',
                    '喻思',
                ],
                // 创建时间
                "createdAt|+1": Mock.Random.date('yyyy-MM-dd'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let reportPost = new ReportPostMock();
export const reportPostRequest = {
    // 获取数据
    'GET /report/post': (req: MockRequest) => { 
        // debugger;
        return reportPost.list(req.queryString);
    },
    // 添加数据列表
    'POST /report/post/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /report/post/:id': (req: MockRequest) => {
        return reportPost.view(req.params.id);
    },
    // 保存数据
    'POST /report/post/:id': (req: MockRequest) => {
        reportPost.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /report/post': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            reportPost.remove(req.queryString.id);
        }
    },
};