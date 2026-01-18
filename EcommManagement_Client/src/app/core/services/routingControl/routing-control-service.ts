import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoutingService {
  private routingEnabled: boolean = true;
  get isRoutingEnabled(): boolean {
    return this.routingEnabled;
  }

  enableRouting() {
    this.routingEnabled = true;
  }
  disableRouting() {
    this.routingEnabled = false;
  }
}
