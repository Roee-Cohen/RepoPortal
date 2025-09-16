import { Component } from '@angular/core';
import { COMMON_IMPORTS } from '../../shared/common.imports';

@Component({
  selector: 'app-about',
  imports: [COMMON_IMPORTS],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  constructor() {}
}
