import { render, screen, fireEvent, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import taskListReducer from "src/store/taskSlice";
import { TaskList } from "src/modules/TaskList";
import { NotifierContainer } from "src/modules/NotifierContainer";

const createTestStore = () => {
  return configureStore({
    reducer: {
      taskList: taskListReducer,
    },
  });
};

describe('Оповещение при выполнении задачи', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('появляется при выполнении задачи и содержит её название', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Прочитать книгу' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    const notificationText = screen.getByText('Задача "Прочитать книгу" завершена');
    expect(notificationText).toBeInTheDocument();
    
    act(() => {
      jest.advanceTimersByTime(2000);
    });
    
    expect(screen.queryByText('Задача "Прочитать книгу" завершена')).not.toBeInTheDocument();
  });
  
  it('одновременно отображается только одно оповещение', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Сделать зарядку' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Приготовить завтрак' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    const checkboxes = screen.getAllByRole('checkbox');
    
    fireEvent.click(checkboxes[0]);
    
    expect(screen.getByText('Задача "Сделать зарядку" завершена')).toBeInTheDocument();
    
    fireEvent.click(checkboxes[1]);
    
    expect(screen.queryByText('Задача "Сделать зарядку" завершена')).not.toBeInTheDocument();
    expect(screen.getByText('Задача "Приготовить завтрак" завершена')).toBeInTheDocument();
    
    const notifications = screen.queryAllByText(/Задача.*завершена/);
    expect(notifications).toHaveLength(1);
  });

  it('показывает последнее оповещение при быстром выполнении нескольких задач', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Проверить почту' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Написать отчет' });
    store.dispatch({ type: 'taskList/addTask', payload: 'Отправить документы' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    const checkboxes = screen.getAllByRole('checkbox');
    
    fireEvent.click(checkboxes[0]);
    fireEvent.click(checkboxes[1]);
    fireEvent.click(checkboxes[2]);
    
    expect(screen.getByText('Задача "Отправить документы" завершена')).toBeInTheDocument();
    expect(screen.queryByText('Задача "Проверить почту" завершена')).not.toBeInTheDocument();
    expect(screen.queryByText('Задача "Написать отчет" завершена')).not.toBeInTheDocument();
  });

  it('автоматически скрывается через 2 секунды', () => {
    const store = createTestStore();
    
    store.dispatch({ type: 'taskList/addTask', payload: 'Запланировать встречу' });
    
    render(
      <Provider store={store}>
        <TaskList />
        <NotifierContainer />
      </Provider>
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(screen.getByText('Задача "Запланировать встречу" завершена')).toBeInTheDocument();
    
    act(() => {
      jest.advanceTimersByTime(2000);
    });
    
    expect(screen.queryByText('Задача "Запланировать встречу" завершена')).not.toBeInTheDocument();
  });
});