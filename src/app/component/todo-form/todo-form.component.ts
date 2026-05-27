import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/model/todo';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges {
isInEditMode : boolean = false
@ViewChild('TodoForm') TodoForm !: NgForm
@Output() emitnewtodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Input() getedittodos  !: Itodo
@Output() getupdateobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(private uuid : UuidService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedittodos'].currentValue){
      this.TodoForm.form.patchValue(this.getedittodos)
      this.isInEditMode = true
    }
    
  }

  ngOnInit(): void {
  }
  onTodoSubmit(){
    if(this.TodoForm.valid){
      let todo : Itodo = {
        ...this.TodoForm.value , todoid : this.uuid.uuid()
      }
      this.TodoForm.reset()
      this.emitnewtodo.emit(todo)
    }
  }

  onUpdate(){
    if(this.TodoForm.valid){
      let updatedobj : Itodo = {
        ...this.TodoForm.value, todoid : this.getedittodos.todoid
      }
      this.TodoForm.reset()
      this.isInEditMode = false
      this.getupdateobj.emit(updatedobj)
    }
  }

}
