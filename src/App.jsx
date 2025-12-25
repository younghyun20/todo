import { useEffect, useState } from 'react'
import './App.css'
import { supabase } from './lib/supabase';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  useEffect( () => {
    fetchTodos();
  },[]);

  const fetchTodos = async () => {
    try{      
      let { data, error } = await supabase.from('todos').select('*');

      if(error){
        console.log(error);
        return;
      }

      setTodos(data || []);

    } catch(erorr) {
      console.log(error);
    }

    
  }

  const addTodo = async (e) => {
    e.preventDefault();

    try{
      const { data, error } = await supabase
        .from('todos')
        .insert([{ text:inputValue},])
        .select();

        if(data && data.length > 0){
          setTodos([data[0], ...todos]);
        }
        setInputValue('');
    }catch(error){
      console.log(error);
    }
  };

  const toggleTodo  = async (id) => {
    try{
      const todo = todos.find((t) => t.id === id);
      
      if(!todo) return;

      const { data, error } = await supabase
        .from('todos')
        .update({completed: !todo.completed })
        .eq('id', id)
        .select();

      if(error){
        console.log(error);
        return;
      }

      if(data && data.length > 0 ){
        setTodos(todos.map((todo) => todo.id === id ? data[0] : todo ) );
      }
      
    }catch(e){
      console.log(e);
    }
  };

  const deleteTodo = async (id) => {
    try{
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);
      
      if(error){
        console.log(error);
        return;
      }

        setTodos(
      todos.filter((todo) => todo.id !== id)
    );

    }catch(e){
      console.log(e);
    }

  };



  return (
    <div className='app'>
      <div className='todo-container'>
        <header className='header'>
          <h1> Todo LIst</h1>
          <p className='subTitle'>일정을 체계적으로 관리하세요</p>
        </header>
        <form className='input-form' onSubmit={addTodo}>
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="새로운 할 일을 입력하세요.."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            추가
          </button>
        </form>

        <div className='todo-list'>
          {
            todos.length === 0? (
              <div className='empty-state' >아직 할 일이 없습니다.</div>              
            ) : (
              todos.map((todo) => 
                <div 
                  key={todo.id}
                  className={`todo-item ${todo.completed ? 'completed' : ''}`}
                >
                  <label className='todo-checkbox'>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                  </label>
                  <span className="todo-text">{todo.text}</span>
                  <button
                    className='delete-button'
                    onClick={() => deleteTodo(todo.id)}
                  >
                    삭제
                  </button>
                </div>   
            ) 
            )
          }
        </div>

      </div>
    </div>
     
  )
}

export default App
