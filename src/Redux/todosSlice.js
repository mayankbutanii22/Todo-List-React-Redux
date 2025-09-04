import { createSlice } from '@reduxjs/toolkit';

const LOCAL_KEY = 'horizons_todos_v1';

const loadFromLocal = () => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('load error', e);
    return [];
  }
};

const saveToLocal = (items) => {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('save error', e);
  }
};

const todosSlice = createSlice({
  name: 'todos',
  initialState: loadFromLocal(),
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
      saveToLocal(state);
    },
    updateTodo: (state, action) => {
      const idx = state.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) {
        state[idx] = { ...action.payload, editing: false };
        saveToLocal(state);
      }
    },
    toggleComplete: (state, action) => {
      const item = state.find(t => t.id === action.payload);
      if (item) {
        item.completed = !item.completed;
        saveToLocal(state);
      }
    },
    deleteTodo: (state, action) => {
      const newState = state.filter(t => t.id !== action.payload);
      saveToLocal(newState);
      return newState;
    },
    clearAll: () => {
      saveToLocal([]);
      return [];
    },
    setEditing: (state, action) => {
   
      state.forEach(t => (t.editing = false));
      
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.editing = true;
      saveToLocal(state);
    }
  }
});

export const { addTodo, updateTodo, toggleComplete, deleteTodo, clearAll, setEditing } = todosSlice.actions;
export default todosSlice.reducer;
