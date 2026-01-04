import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DeptBoardsService {
  public dept_id: string;

  constructor() {}

  getDeptId() {
    return this.dept_id;
  }

  setDeptId(value: string) {
    this.dept_id = value;
  }
}
