// React imports
import React, { useContext, useState, useEffect } from 'react';

// Material-UI core components
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';

// Material-UI styling
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Third-party libraries
import { v4 as uuidv4 } from 'uuid';

// Local components
import Todo from './Todo';

// Local context
import TodosContext from '../context/TodosContext';

const theme = createTheme({
    palette: {
        primary: {
            main: '#99163d'
        },
    },
    typography: {
        fontFamily: [
            "Alex"
        ]
    }
});



const ToDoList = () => {
    const { Todos, setTodos } = useContext(TodosContext);
    const [titleInput, setTitleInput] = useState('');
    const [displayType, setDisplayType] = useState('all');

    const completedTodos = Todos.filter((t) => {
        return t.isCompleted
    });
    const notCompletedTodos = Todos.filter((t) => {
        return !t.isCompleted
    });

        let todosToBeRendered = Todos ;

        if(displayType == "completed"){
            todosToBeRendered = completedTodos ;
        }else if (displayType == "notCompleted") {
            todosToBeRendered = notCompletedTodos;
        }else{
            todosToBeRendered = Todos ;
        }

        const todosList = todosToBeRendered.map((t) => {
        return <Todo todo={t} key={t.id} />
    })

    useEffect(() => {
        const storageTodos = JSON.parse(localStorage.getItem('todos'));
        if (storageTodos) {
        setTodos(storageTodos);
        }
    }, []);

    function changeDisplayType(event) {
        setDisplayType(event.target.value);
    }


    function handleAdd() {
        const UpdatedTodos = [...Todos, {id: uuidv4(), title: titleInput, details: '', isCompleted: false}]
        setTodos([...Todos, {id: uuidv4(), title: titleInput, details: '', isCompleted: false}]);
        localStorage.setItem('todos', JSON.stringify(UpdatedTodos));
        setTitleInput('');
    }


    return (
        <Container maxWidth="md">
            <Card sx={{ minWidth: 675,maxHeight: '90vh', overflowY: 'scroll'}}>
                <CardContent>
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }} className='text-center'>
                        مهامي
                    </Typography>
                    <Divider variant="middle" />
                    <ThemeProvider theme={theme}>
                        <ToggleButtonGroup
                            color="primary"
                            value={displayType}
                            exclusive
                            onChange={changeDisplayType}
                            aria-label="Platform"
                            className='mt-4 w-full flex justify-center'
                        >
                            <ToggleButton value="all">الكل</ToggleButton>
                            <ToggleButton value="completed">منجز</ToggleButton>
                            <ToggleButton value="notCompleted">غير منجز</ToggleButton>
                        </ToggleButtonGroup>
                    </ThemeProvider>
                    {todosList}
                </CardContent>
                <CardActions>
                    <Box sx={{ flexGrow: 1 , justifyContent: 'center', alignItems: 'center' , width: '100%' ,}}> 
                        <ThemeProvider theme={theme}>
                            <Grid container spacing={1}>
                                <Grid size={8}>
                                    <TextField value={titleInput} onChange={(e) => setTitleInput(e.target.value)} id="outlined-basic" label="عنوان المهمة" variant="outlined" sx={{width: '100%',}}/>
                                </Grid>
                                <Grid size={4}>

                                        <Button onClick={handleAdd} variant="contained" size="large" sx={{width: '100%', height:'95%' , fontFamily: 'Alex',}} disabled={titleInput.length <= 4}>اضافة</Button>

                                </Grid>
                            </Grid>
                        </ThemeProvider>
                    </Box>
                </CardActions>
            </Card>
        </Container>
    )
}

export default ToDoList