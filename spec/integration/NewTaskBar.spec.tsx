import { render, screen } from "@testing-library/react";
import { NewTaskBar } from "src/modules/NewTaskBar";
import ue from "@testing-library/user-event";
import { JestStoreProvider } from "../utils/JestStoreProvider";
import * as taskSliceModule from "src/store/taskSlice";

const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

it.each([
  ["Длинный неподходящий заголовок тут", true, true],
  ["Хороший заголовок", false, false],
  ["", true, false],
])("Создание задачи", async (text, isDisabled, isHinted) => {
  render(<NewTaskBar />, {
    wrapper: JestStoreProvider,
  });

  const inputEl = screen.getByRole("textbox");
  const hintEl = screen.getByTestId("input-hint-text");
  const addBtnEl = screen.getByRole("button");

  await userEvent.clear(inputEl);

  if (text) {
    await userEvent.type(inputEl, text);
  }

  expect(inputEl).toHaveValue(text);
  expect(addBtnEl.hasAttribute("disabled")).toBe(isDisabled);
  expect(hintEl.innerHTML.length > 0).toBe(isHinted);
});

it("Не больше 10 новых задач", async () => {
  const spied = jest
    .spyOn(taskSliceModule, "uncompleteCount")
    .mockReturnValue(10);

  render(<NewTaskBar />, {
    wrapper: JestStoreProvider,
  });

  const inputEl = screen.getByRole("textbox");
  const addBtnEl = screen.getByRole("button");

  expect(inputEl).toBeDisabled();
  expect(addBtnEl).toBeDisabled();
});
