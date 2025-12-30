import React from 'react'
import './CSS/TodoItems.css'
import tick from './Assets/tick.png'
import not_tick from './Assets/not_tick.png'
import cross from './Assets/cross.jpg'

const TodoItems = ({ no, dispaly, text, setTodos }) => {

  const deleteTodo = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo) => todo.no !== no);
    setTodos(data);
  }

  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        if (data[i].dispaly === "") {
          data[i].dispaly = "line-through";
        }
        else {
          data[i].dispaly = "";
        }
        break;
      }
    }
    setTodos(data);
  }
  return (
    <div className='todoitems'>
      <div className={`todoitems-container ${dispaly}`} onClick={() => { toggle(no) }}>
        {dispaly === "" ? <img src={not_tick} alt="" /> : <img src={tick} alt="" />}
        <div className="todoitems-text">{text}</div>
      </div>
      <img src={cross} alt="" onClick={() => deleteTodo(no)} className='todoitems-cross-icon' />
    </div>
  )
}

export default TodoItems
