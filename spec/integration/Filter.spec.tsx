import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import taskListReducer from "src/store/taskSlice";
import { TaskList } from "src/modules/TaskList";

const createTestStore = () => {
  return configureStore({
    reducer: {
      taskList: taskListReducer,
    },
  });
};

describe('Список задач', () => {
  it('с включенным фильтром', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Невыполненная задача 1' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Невыполненная задача 2' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выполненная задача' });
    
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[2].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    const filterButton = screen.getByText('Скрыть выполненные');
    fireEvent.click(filterButton);
    
    expect(screen.getByText('Невыполненная задача 1')).toBeInTheDocument();
    expect(screen.getByText('Невыполненная задача 2')).toBeInTheDocument();
    expect(screen.queryByText('Выполненная задача')).not.toBeInTheDocument();
  });
  
  it('с выключенным фильтром', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Невыполненная задача' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выполненная задача' });
    
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[1].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    const filterButton = screen.getByText('Скрыть выполненные');
    fireEvent.click(filterButton);
    fireEvent.click(filterButton);
    
    expect(screen.getByText('Невыполненная задача')).toBeInTheDocument();
    expect(screen.getByText('Выполненная задача')).toBeInTheDocument();
  });
  
  it('показывает количество невыполненных задач при активном фильтре', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Невыполненная задача 1' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Невыполненная задача 2' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Выполненная задача' });
    
    const tasks = store.getState().taskList.list;
    store.dispatch({ type: 'taskList/toggleTask', payload: tasks[2].id });
    
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    
    const filterButton = screen.getByText('Скрыть выполненные');
    fireEvent.click(filterButton);
    
    expect(screen.getByText(/Задач: 2/)).toBeInTheDocument();
  });
});