import { MockRequest, MockStatusError } from '@delon/mock';
// import { chunk, indexOf } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock
interface customerMigrateMockData {
    id: number | string,
    customerName: string,
    oldUserName: string,
    targetUserName: string,
    update: string,
}
class customerMigrateMock {
    private dataList: Array<customerMigrateMockData>;
    constructor(private data: Array<customerMigrateMockData>) {
        this.dataList = this.data;
    }

    addData(data: customerMigrateMockData) {
        this.dataList.push(data);
    }
    
    getData(): Array<customerMigrateMockData> {
        return this.dataList;
    }
    
    edit(id: number) {
        return this.dataList.filter(item => item.id == id);
    }

    save(body: customerMigrateMockData) {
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

let customerMigrateData = [];
for(let i=0; i < 250; i++) {
    customerMigrateData.push({
        id: i++,
        customerName: {
            id: 4651,
            name: '许怀宏',
        },
        oldUserName: {
            id: 541,
            name: '王成堃',
        },
        targetUserName: {
            id: 846,
            name: '蒋艳丽',
        },
        update: '2018-06-03 17:35:33',
    });
}

let customerMigrate = new customerMigrateMock(customerMigrateData);

export const customerMigrateList = {
    // 获取数据
    'GET /sys/customerMigrate': () => { 
        return customerMigrate.getData();
    },
    // 获取数据
    'GET /sys/customerMigrate/edit/:id': (req: MockRequest) => {
        return customerMigrate.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/customerMigrate/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/customerMigrate/save': (req: MockRequest) => {
        customerMigrate.save(req.body);
    },
    // 删除数据
    'POST /sys/customerMigrate/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            customerMigrate.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};