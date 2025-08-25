import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { List } from "src/components/List";
import { 
  deleteTask, 
  toggleTask, 
  toggleFilter, 
  filterCompletedSelector,
  uncompleteCount,
  tasksSelector 
} from "src/store/taskSlice";

export const TaskList = () => {
  const items = useSelector(tasksSelector); 
  const filterActive = useSelector(filterCompletedSelector);
  const uncompleted = useSelector(uncompleteCount);
  const dispatch = useDispatch();

  const handleDelete = (id: Task["id"]) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task["id"]) => {
    dispatch(toggleTask(id));
  };

  const handleFilterToggle = () => {
    dispatch(toggleFilter());
  };


  const filteredItems = filterActive 
    ? items.filter(item => !item.done)
    : items;

  return (
    <div>
      <div className="filter-control">
        <button 
          onClick={handleFilterToggle}
          className={filterActive ? 'active' : ''}
        >
          {filterActive ? 'Показать все' : 'Скрыть выполненные'}
        </button>
        {filterActive && (
          <span className="filter-count">
            Задач: {uncompleted}
          </span>
        )}
      </div>
      {filteredItems.length > 0 ? (
        <List items={filteredItems} onDelete={handleDelete} onToggle={handleToggle} />
      ) : (
        <Empty />
      )}
    </div>
  );
};