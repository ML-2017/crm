import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface RestLogMockData extends BaseMock {

}
class RestLogMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 结算单号
                "remainder_end|+1": [
                    7630,
                    8226,
                    8227,
                    8224,
                ],
                // 业务员
                "salesman|+1": [
                    {id: 1347, name: '邱恩晓'},
                    {id: 1851, name: '胡海洋'},
                    {id: 3579, name: '胡耀平'},
                    {id: 8656, name: '孟会云'},
                ],
                // 推广人
                "popularizing_person|+1": [
                    {id: 1347, name: '邱恩晓'},
                    {id: 1851, name: '胡海洋'},
                    {id: 3579, name: '胡耀平'},
                    {id: 8656, name: '孟会云'},
                ],
                // 原结算日期
                "old_settlement_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 区域经理
                "regional_manager|+1": [
                    {id: 95, name: '曾彩珍'},
                    {id: 1004, name: '肖丰波'},
                    {id: 148 , name: '曹建霞'},
                    {id: 137, name: '孙迤丽'},
                ],
                // 部门名称
                "department|+1": [
                    '广东办事处',
                    '山东办事处',
                    '山西办事处',
                    '陕西办事处',
                ],
                // 剩余尾款
                "surplus_price|+1": [
                    162,
                    34066,
                    7656,
                    71,
                ],
                // 是否已结算
                "is_settle|+1": [
                    true,
                    false,
                ],
                // 交易金额
                "trade_price|+1": [
                    -120,
                    34033,
                    7557,
                    14,
                ],
                // 尾款结算单日期
                "end_settlement_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 备注
                "remark|+1": [
                    '历史尾款',
                    '尾款',
                ],
                // 创建时间
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let restlog = new RestLogMock();
export const RestLogRequest = {
    // 获取数据
    'GET /settlement/rest-log': (req: MockRequest) => { 
        // debugger;
        return restlog.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/rest-log/add': (req: MockRequest) => {
        console.log(restlog);
    },
    // 查看
    'GEt /settlement/rest-log/:id': (req: MockRequest) => {
        return restlog.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/rest-log/:id': (req: MockRequest) => {
        restlog.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/rest-log': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            restlog.remove(req.queryString.id);
        }
    },
};