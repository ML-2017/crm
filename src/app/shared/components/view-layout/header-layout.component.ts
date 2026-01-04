import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
    selector: 'fs-header-layout',
    template: `<ng-content></ng-content>`,
    styles: [],
    host: {
        '[class.header-layout]': 'true',
    },
})

export class HeaderLayoutComponent implements OnInit, OnDestroy {
    constructor() {}

    ngOnInit(): void {}

    ngOnDestroy(): void {}
}