import { act, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { Notifier } from "src/components/Notifier";
import { NotifierContainer } from "src/modules/NotifierContainer";
import { store } from "src/store/configureStore";
import { addTask, clearNotification, toggleTask } from "src/store/taskSlice";

describe('Окно оповещения', () => {
    beforeEach(() => {
    store.dispatch(clearNotification())
});

    it('автоматически исчезает с экрана через 2 секунды', async () => {
        const fn = jest.fn();

        render(<Notifier open={true} task="Любая задача" onClose={fn} />);

        act(() => {
        jest.runAllTimers();
        });
        
        expect(fn).toBeCalled();
    });

    it('при выполнении задачи должно появляться оповещение', () => {
    render(
      <Provider store={store}>
        <NotifierContainer />
      </Provider>
    );


    act(() => {
      store.dispatch(addTask('Тестовая задача'));
    });
    act(() => {
      const taskId = store.getState().taskList.list[0].id;
      store.dispatch(toggleTask(taskId));
    });

    expect(screen.getByText('Задача "Тестовая задача" завершена')).toBeInTheDocument();
  });
});