import { NgModule } from "@angular/core";
import { PhonePipe } from './phone.pipe';
import { AddressPipe } from './address.pipe';
import { StatusPipe } from "./status.pipe";
import { DashIfEmpPipe } from './dash-if-emp.pipe';
@NgModule({
    declarations: [
    PhonePipe,
    AddressPipe,
    StatusPipe,
    DashIfEmpPipe,
  ],
    exports: [
        PhonePipe,
        AddressPipe,
        StatusPipe,
        DashIfEmpPipe
    ]
})
export class PipeModule{ }