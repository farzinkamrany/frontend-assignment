import React from "react";
import ListItem from "./ListItem";
import type { Item } from "../App";

interface Props {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
}

const ListView: React.FC<Props> = ({ items, onEdit, onDelete }) => {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <ListItem
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ListView;
