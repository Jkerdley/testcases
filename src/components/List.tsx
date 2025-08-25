import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const List = ({ items, onDelete, onToggle }: Props) => {
  const uncompleted = items.filter(item => !item.done);
  const completed = items.filter(item => item.done);
  
  const limitedUncompleted = uncompleted.slice(0, 10);
  const displayedItems = [...limitedUncompleted, ...completed];

  return (
    <ul className="task-list tasks">
      {displayedItems.map((item) => (
        <Item
          {...item}
          key={item.id}
          onDelete={onDelete}
          onToggle={onToggle} />
      ))}
    </ul>
  );
};