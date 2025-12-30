import './CSS/ToDo.css'
import React, { useEffect, useRef, useState } from 'react'
import TodoItems from './TodoItems';

let count = 0;
const ToDo = () => {
    const [todos, setTodos] = useState([]);
    const inputRef = useRef(null);
    const add = () => {
        setTodos([...todos, { no: count++, text: inputRef.current.value, dispaly: "" }]);
        inputRef.current.value = "";
        localStorage.setItem("todos_count", count);
    }
    useEffect(() => {
        setTodos(JSON.parse(localStorage.getItem("todos")));
        count = localStorage.getItem("todos_count");
    }, [])

    useEffect(() => {
        setTimeout(() => {
            console.log(todos);
            localStorage.setItem("todos", JSON.stringify(todos))
        }, 100);
    }, [todos]);

    return (
        <div className='todo'>
            <div className="todo-header">TO-DO LIST</div>
            <div className="todo-add">
                <input type="text" placeholder='Add your Tasks..' className='todo-input' ref={inputRef} />
                <div className="todo-add-btn" onClick={() => { add() }}>ADD</div>
            </div>
            <div className="todo-list">
                {todos.map((item, index) => {
                    return <TodoItems key={index} setTodos={setTodos} no={item.no} dispaly={item.dispaly} text={item.text} />
                })}
            </div>
        </div>
    )
}

export default ToDo
