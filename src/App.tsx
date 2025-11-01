import React, { useState, useCallback, useMemo } from "react";
import ItemFormModal from "./components/ItemFormModal";
import ListView from "./components/ListView";
import styles from "./app.module.css";

export interface Item {
  id: number;
  title: string;
  subtitle: string;
  dateCreated: string;
}

const App: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = useCallback((item?: Item) => {
    setEditingItem(item || null);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setEditingItem(null);
    setIsModalOpen(false);
  }, []);

  const handleSave = useCallback(
    (data: Omit<Item, "id" | "dateCreated">) => {
      setItems((prev) =>
        editingItem
          ? prev.map((i) => (i.id === editingItem.id ? { ...i, ...data } : i))
          : [
              ...prev,
              {
                id: Date.now(),
                dateCreated: new Date().toLocaleString(),
                ...data,
              },
            ]
      );
      handleCloseModal();
    },
    [editingItem, handleCloseModal]
  );

  const handleDelete = useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const hasItems = useMemo(() => items.length > 0, [items]);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>List Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className={styles.createButton}
        >
          + Create New Item
        </button>
      </header>

      <section className={styles.listWrapper}>
        {hasItems ? (
          <ListView
            items={items}
            onEdit={handleOpenModal}
            onDelete={handleDelete}
          />
        ) : (
          <p className={styles.emptyText}>
            No items yet. Click <strong>"Create New Item"</strong> to add one.
          </p>
        )}
      </section>

      {isModalOpen && (
        <ItemFormModal
          onClose={handleCloseModal}
          onSave={handleSave}
          initialData={editingItem ?? undefined}
        />
      )}
    </main>
  );
};

export default App;
