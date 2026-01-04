import { MockRequest, MockStatusError } from '@delon/mock';
// import { chunk, indexOf } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock
interface approvalStreamMockData {
    id: number | string,
    name: string,
    key: string,
    desc: string,
    create: string,
    update: string,
}
class ddlMock {
    private dataList: Array<approvalStreamMockData>;
    constructor(private data: Array<approvalStreamMockData>) {
        this.dataList = this.data;
    }

    addData(data: approvalStreamMockData) {
        this.dataList.push(data);
    }
    
    getData(): Array<approvalStreamMockData> {
        return this.dataList;
    }
    
    edit(id: number) {
        return this.dataList.filter(item => item.id == id);
    }

    save(body: approvalStreamMockData) {
        if(body.id) {
            this.dataList.forEach((item, key) => {
                if(item.id == body.id) {
                    this.dataList[key] = body;
                }
            });
        } else {
            this.dataList.push(Object.assign({id: Math.random()}, body));
        }
    } 

    remove(id: number) {
        this.dataList.forEach((item, key) => {
            if (item.id === id) {
                this.dataList.splice(key, 1);
            }
        });
    }
}

let approvalStreamData = [];
for(let i=0; i < 150; i++) {
    approvalStreamData.push({
        name: `${i}KA`,
        key: `${i}CUSTOMER.TERMINAL`,
        desc: '备案表审批流程',
        create: '2018-06-03 17:35:33',
        update: '2018-06-03 17:35:33',
    });
}

let approvalStream = new ddlMock(approvalStreamData);

export const approvalStreamList = {
    // 获取数据
    'GET /sys/approvalStream': () => { 
        return approvalStream.getData();
    },
    // 获取数据
    'GET /sys/approvalStream/edit/:id': (req: MockRequest) => {
        return approvalStream.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/approvalStream/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/approvalStream/save': (req: MockRequest) => {
        approvalStream.save(req.body);
    },
    // 删除数据
    'POST /sys/approvalStream/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            approvalStream.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};