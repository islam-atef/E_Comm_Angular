import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { IProduct } from './shared/Models/IProduct';
import { IPagination } from './shared/Models/Pagination';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  constructor(private http: HttpClient) { }

  // This method is called when the component is initialized
  // It is a lifecycle hook that allows you to perform any necessary setup
  // For example, you can fetch data from a server or initialize component state
  // In this case, it is currently empty, but you can add your own logic here
  // The ngOnInit method is part of the OnInit interface, which is implemented by this component
  // It is a good place to put initialization code that needs to run after the component is created
  // You can also use this method to subscribe to observables or perform any other setup tasks
  ngOnInit(): void {
  }
}
