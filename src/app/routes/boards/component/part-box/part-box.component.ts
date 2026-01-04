import { Component, Input, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';

@Component({
  selector: 'mai-part-box',
  templateUrl: './part-box.component.html',
  styleUrls: ['./part-box.component.less'],
})
export class PartBoxComponent implements OnInit {
  /** 标题 */
  @Input() notitle: boolean = false;

  constructor(private http: _HttpClient) {}

  ngOnInit() {}
}
