import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleComplete, deleteTodo, updateTodo } from '../Redux/todosSlice';
import styles from './TodoItem.module.css';


export default function TodoItem({ item }) {
const dispatch = useDispatch();


const onEdit = () => dispatch(updateTodo({ ...item, editing: true }));


return (
<li className={styles.item}>
<div className={styles.left}>
<input type="checkbox" checked={!!item.completed} onChange={() => dispatch(toggleComplete(item.id))} />
<div className={styles.meta}>
<div className={styles.name}>{item.name} <span className={styles.age}>{item.age ? `· ${item.age}` : ''}</span></div>
<div className={styles.info}>{item.email} · {item.address}</div>
</div>
</div>
<div className={styles.actions}>
<button className={styles.icon} onClick={onEdit}>Edit</button>
<button className={styles.icon} onClick={() => dispatch(deleteTodo(item.id))}>Delete</button>
</div>
</li>
);
}