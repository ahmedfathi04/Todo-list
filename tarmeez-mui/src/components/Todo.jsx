// React imports
import { useContext, useState } from 'react';

// Material-UI core components
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

// Material-UI icons
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

// Local context
import TodosContext from '../context/TodosContext';





const Todo = ({todo}) => {
    const { Todos, setTodos } = useContext(TodosContext);
    const [open, setOpen] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [updatedTodo, setUpdatedTodo] = useState({ title: '', details: '' });


    const handleClickOpen = () => {
    setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleClickOpenEdit = () => {
        setUpdatedTodo({ title: todo.title, details: todo.details });
        setOpenEdit(true);
    };

    const handleCloseEdit = () => {
        setOpenEdit(false);
        setUpdatedTodo({ title: '', details: '' });
    };

    const handleSubmit = () => {
        const UpdatedTodos = Todos.map((t) => (
            t.id === todo.id ? {...t, title: updatedTodo.title, details: updatedTodo.details} : t));
        setTodos(UpdatedTodos);
        localStorage.setItem('todos', JSON.stringify(UpdatedTodos));
        setOpenEdit(false);     
    };


    const handleDeleteConfirm = () => {
        const updatedTodos = Todos.filter((t) => t.id !== todo.id);
        setTodos(updatedTodos);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
    };


    function handleCheckClicked() {
        const updatedTodos = Todos.map((t) => {
            if(t.id === todo.id) {
                t.isCompleted = !t.isCompleted;
            }
            return t;
        });
        setTodos(updatedTodos);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
    }

    return (
    <>
        {/* edit modal */}
            <Dialog open={openEdit} onClose={handleCloseEdit}>
                <DialogTitle>تعديل المهمة</DialogTitle>
                <DialogContent>

                    <form onSubmit={handleSubmit} id="subscription-form">
                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        name="email"
                        label="العنوان"
                        fullWidth
                        variant="standard"
                        value={updatedTodo.title}
                        onChange={(e) => setUpdatedTodo({...updatedTodo, title: e.target.value})}
                        />
                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        name="email"
                        label="التفاصيل"
                        fullWidth
                        variant="standard"
                        value={updatedTodo.details}
                        onChange={(e) => setUpdatedTodo({...updatedTodo, details: e.target.value})}
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseEdit}>الغاء</Button>
                    <Button type="submit" form="subscription-form" onClick={handleSubmit}>
                        تأكيد
                    </Button>
                </DialogActions>
            </Dialog>
        {/*====== edit modal ======*/}

        {/* delete modal */}
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">
                هل انت متأكد من رغبتك في حذف المهمة؟
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    لا يمكنك التراجع عن الحذف بعد اتمامه
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>إلغاء</Button>
                <Button onClick={() => { handleClose(); handleDeleteConfirm(); }} autoFocus>
                    حذف
                </Button>
            </DialogActions>
        </Dialog>
        {/* ======== delete modal ======== */}
        <Card sx={{ 
            minWidth: 465 ,
            backgroundColor: '#283593',
            color: 'white',
            marginTop: 3,
            transition: 'padding 0.2s ease-in-out',
            '&:hover': {
                paddingTop: 2,
                paddingBottom: 2,
                boxShadow: '0 7px 7px rgba(0,0,0,0.4)'
            }
            }}>
            <CardContent>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={8}>
                            <Typography variant="h5" sx={{textDecoration: todo.isCompleted ? 'line-through' : 'none'}}>{todo.title}</Typography>
                            <Typography variant="h6">{todo.details}</Typography>
                        </Grid>
                        <Grid size={4} display="flex" justifyContent="center" alignItems="center" gap={1}>
                            {/*  ckeck button  */}
                            <IconButton aria-label="check" onClick={handleCheckClicked}
                                sx={{
                                    color: todo.isCompleted ? 'white' : '#8bc34a',
                                    backgroundColor: todo.isCompleted ? '#8bc34a' : 'white',
                                    border: 2,
                                    borderColor: '#8bc34a',
                                    borderStyle: 'solid',
                                    '&:hover': {
                                        backgroundColor: '#c5c5c5',
                                        boxShadow: '0 7px 5px rgba(0, 0, 0, 0.4)'
                                    }
                                }}>
                                <CheckTwoToneIcon />
                            </IconButton>
                            {/* ======== ckeck button ======== */}

                            {/* edit button */}
                            <IconButton aria-label="check"     
                                sx={{ 
                                    color: '#1769aa', 
                                    backgroundColor: 'white', 
                                    border: 2, 
                                    borderColor: '#1769aa',
                                    borderStyle: 'solid',
                                    '&:hover': {
                                        backgroundColor: '#c5c5c5',
                                        boxShadow: '0 7px 5px rgba(0, 0, 0, 0.4)'
                                    }
                                }}
                                onClick={handleClickOpenEdit}>
                                <EditTwoToneIcon />
                            </IconButton>
                            {/* ======== edit button ======== */}

                            {/* delete button */}
                            <IconButton aria-label="check"     
                                sx={{ 
                                    color: '#b23c17', 
                                    backgroundColor: 'white', 
                                    border: 2, 
                                    borderColor: '#b23c17',
                                    borderStyle: 'solid',
                                    '&:hover': {
                                        backgroundColor: '#c5c5c5',
                                        boxShadow: '0 7px 5px rgba(0, 0, 0, 0.4)'
                                    }
                                }}
                                onClick={handleClickOpen}
                                >
                                <DeleteTwoToneIcon />
                            </IconButton>
                            {/* ======== delete button ======== */}
                        </Grid>
                    </Grid>
                </Box>
            </CardContent>
        </Card>
    </>
    );
}

export default Todo;