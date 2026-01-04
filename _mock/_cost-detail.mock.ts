import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface CostDetailMockData extends BaseMock {

}
class CostDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|+1": 100,
                // 科目名称
                "subject|+1": 60000,
                // 方盛承担费用
                "fs_cost|+1": [
                    24260,
                    34659,
                    64658,
                    84657,
                ],
                // 部门承担费用
                "dept_cost|+1": [
                    442660,
                    442659,
                    442658,
                    442657,
                ],
                // 费用承担情况
                "cost_condition|+1": [
                    '公司承担首营资料320元，部门承担发货袋95元',
                    '公司承担首营资料520元，部门承担发货袋195元',
                    '',
                    '公司承担首营资料320元',
                ],
                // 备注
                "memo|+1": [
                    '1、2019年12月邮政快递费用（2019.12.16-2020.1.15）1072.17元',
                    '2、2020.2月勇达速递费用（2020.1.16-2020.2.29）1438.87元',
                    '3、2020年1月勇达速递费用（2019.12.16-2020.1.15) 4119.53元',
                    '4、2020年2月邮政快递费用（2020年1月16日-2020年2月29日）498.11元',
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

let costDetail = new CostDetailMock();
export const CostDetailRequest = {
    // 获取数据
    'GET /cost/detail/list': (req: MockRequest) => { 
        // debugger;
        return costDetail.list(req.queryString);
    },
    // 添加数据列表
    'POST /cost/detail/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /cost/detail/:id': (req: MockRequest) => {
        return costDetail.view(req.params.id);
    },
    // 保存数据
    'POST /cost/detail/:id': (req: MockRequest) => {
        costDetail.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /cost/detail': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            costDetail.remove(req.queryString.id);
        }
    },
};