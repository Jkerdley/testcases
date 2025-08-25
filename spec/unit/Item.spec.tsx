import { render, fireEvent, screen } from "@testing-library/react";
import { Item } from "src/components/Item";

describe('Элемент списка задач', () => {

    const onDelete = jest.fn()
    const onToggle = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    it('название не должно быть больше 32 символов', () => {
        const veryLongHeader = 'Какой-то длинный заголовок, который должен быть больше 32 знаков'
        render(<Item id="1" header={veryLongHeader} done={false} onDelete={onDelete} onToggle={onToggle}  />)

        expect(screen.getByText(veryLongHeader.slice(0, 32) + '...')).toBeInTheDocument();
    });

    it('название не должно быть пустым', () => {
         render(<Item id="1" header='' done={false} onDelete={onDelete} onToggle={onToggle}  />)

         expect(screen.getByText('Без названия')).toBeInTheDocument();
    });

    it('нельзя удалять невыполненные задачи', () => {
        render(<Item id="1" header='Тестовая задача' done={false} onDelete={onDelete} onToggle={onToggle}  />)

        const deleteButton = screen.getByAltText('Удалить').closest('button');
        expect(deleteButton).toBeDisabled();
        
        fireEvent.click(deleteButton!);
        expect(onDelete).not.toHaveBeenCalled();
    });

    it('отображается корректно при выполнении задачи', () => {
        const {rerender} = render(<Item id="1" header='Тестовая задача' done={false} onDelete={onDelete} onToggle={onToggle}  />)
        expect(screen.getByText('Тестовая задача')).not.toHaveStyle('text-decoration: line-through')

        rerender(<Item id="1" header='Тестовая задача' done={true} onDelete={onDelete} onToggle={onToggle}  />)
        expect(screen.getByText('Тестовая задача')).toHaveStyle('text-decoration: line-through')
    });

    it('вызывает onToggle при клике на checkbox или label', () => {
       render(<Item id="1" header="Тестовая задача" done={true} onDelete={onDelete} onToggle={onToggle}  />)
        
        const checkbox = screen.getByRole('checkbox');
        fireEvent.click(checkbox);
        expect(onToggle).toHaveBeenCalledWith('1');
        
    });
});