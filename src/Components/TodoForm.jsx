import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, updateTodo } from '../Redux/todosSlice';
import { v4 as uuidv4 } from 'uuid';
import styles from './TodoForm.module.css';


export default function TodoForm() {
const dispatch = useDispatch();
const editing = useSelector(state => state.todos.find(t => t.editing));
const [form, setForm] = useState({ name:'', age:'', address:'', email:'', completed:false });


useEffect(() => {
if (editing) setForm(editing);
}, [editing]);


const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });


const onSubmit = e => {
e.preventDefault();
if (!form.name.trim() || !form.email.trim()) return alert('Name and Email required');


if (form.id) {
dispatch(updateTodo(form));
} else {
dispatch(addTodo({ ...form, id: uuidv4(), createdAt: Date.now() }));
setForm({ name:'', age:'', address:'', email:'', completed:false });
}
};


return (
<form className={styles.form} onSubmit={onSubmit}>
<h3>{form.id ? 'Edit Person' : 'Add Person'}</h3>
<label>Name<input name="name" value={form.name} onChange={onChange} /></label>
<label>Age<input name="age" value={form.age} onChange={onChange} /></label>
<label>Address<input name="address" value={form.address} onChange={onChange} /></label>
<label>Email<input name="email" value={form.email} onChange={onChange} /></label>
<div className={styles.row}>
<button type="submit" className={styles.primary}>{form.id ? 'Update' : 'Add'}</button>
<button type="button" className={styles.ghost} onClick={() => setForm({ name:'', age:'', address:'', email:'', completed:false })}>Clear</button>
</div>
</form>
);
}