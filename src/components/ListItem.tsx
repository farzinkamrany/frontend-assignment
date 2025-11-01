import React, { memo, useMemo, useState } from "react";
import type { Item } from "../App";
import Button from "./common/Button";
import WarningModal from "./common/WarningModal";
import styles from "./listItem.module.css";

interface Props {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
}

const ListItem: React.FC<Props> = memo(({ item, onEdit, onDelete }) => {
  const [showWarning, setShowWarning] = useState(false);

  const formattedDate = useMemo(() => {
    try {
      const date = new Date(item.dateCreated);
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return item.dateCreated;
    }
  }, [item.dateCreated]);

  const handleConfirmDelete = () => {
    onDelete(item.id);
    setShowWarning(false);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.info}>
          <h3 className={styles.title}>{item.title}</h3>
          {item.subtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
          <span className={styles.date}>{formattedDate}</span>
        </div>

        <div className={styles.actions}>
          <Button
            onClick={() => onEdit(item)}
            variant="secondary"
            className={styles.button}
          >
            ✏️ Edit
          </Button>
          <Button
            onClick={() => setShowWarning(true)}
            variant="danger"
            className={styles.button}
          >
            🗑 Delete
          </Button>
        </div>
      </div>

      {showWarning && (
        <WarningModal
          message="Are you sure you want to delete this item?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowWarning(false)}
        />
      )}
    </>
  );
});

ListItem.displayName = "ListItem";

export default ListItem;
