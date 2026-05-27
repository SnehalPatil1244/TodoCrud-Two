import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/model/todo';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() getdata !: Array<Itodo>
@Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
@Output()emiteditobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(private matdialog : MatDialog) { }

  ngOnInit(): void {
  }

  onRemove(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are you Sure , You Want To Remove The Id ${todoid}`

    let matref = this.matdialog.open(GetConfirmationComponent, config)
    matref.afterClosed().subscribe(getconfirm =>{
      if(getconfirm){
        this.emitremoveid.emit(todoid)
      }
    })
  }

  onEdit(todo : Itodo){
    this.emiteditobj.emit(todo)

  }

  TrackByfun(index : number , todo : Itodo){
    return todo.todoid
  }

}
