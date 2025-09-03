import './App.css'
import ToDoList from './components/ToDoList'
import {ThemeProvider , createTheme} from '@mui/material/styles';
import TodosContext from './context/TodosContext';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

const theme = createTheme({
    typography: {
      fontFamily: [
        "Alex"
      ]
    }
});

const initialTodos = [
    {
        id: uuidv4(),
        title: 'المهمة الأولي',
        details: 'تفاصيل المهمة الاولي',
        isCompleted: false
    },
    {
        id: uuidv4(),
        title: 'المهمة الأولي',
        details: 'تفاصيل المهمة الاولي',
        isCompleted: false
    },
    {
        id: uuidv4(),
        title: 'المهمة الأولي',
        details: 'تفاصيل المهمة الاولي',
        isCompleted: false
    },
]

function App() {
  const [Todos, setTodos] = useState(initialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div>
        <TodosContext.Provider value={{ Todos, setTodos }}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  )
}

export default App
