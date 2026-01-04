import { MockRequest } from '@delon/mock';
import { BaseMock } from '../base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

class ApproveFlowMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|1": [
              {
                "id|50-150": 100,
                "initiator": {
                    "id": 5,
                    "name": '丁海艳',
                    "job": '区域经理',
                    "department": '湖南骨科线',
                },
                "approve|2-4": [
                    {
                        "approver_name|+1": [
                            {"id": 5, "name": '丁海艳', "job": "区域经理", "department": '湖南骨科线'},
                            {"id": 1336, "name": '夏林', "job": "片区经理审批", "department": '湖南骨科线'},
                            {"id": 31, "name": '章开敏', "job": "部门经理", "department": '湖南骨科线'},
                        ],
                        "time_consuming": Mock.Random.time(),
                        "start_date": Mock.Random.date('yyyy-MM-dd'),
                        "end_date": Mock.Random.date('yyyy-MM-dd'),
                        "status|+1": ['0', '-1', '1'],
                        "extra|+1": [
                            {'text': ''},
                            {'text': '长沙益讯医药咨询服务中心于1月24日通过资格认定审核'},
                        ]
                    }
                ],
                "createdAt": Mock.mock('@date()'),
                "updatedAt": Mock.mock('@date()'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let approveFlow = new ApproveFlowMock();
export const approveFlowRequest = {
    // 获取数据
    'GET /approve-flow': (req: MockRequest) => { 
        // debugger;
        return approveFlow.list(req.queryString);
    },
    // 添加数据列表
    'POST /approve-flowt/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /approve-flow/:id': (req: MockRequest) => {
        return approveFlow.view(req.params.id);
    },
    // 保存数据
    'POST /approve-flow/:id': (req: MockRequest) => {
        approveFlow.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /approve-flow': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            approveFlow.remove(req.queryString.id);
        }
    },
};