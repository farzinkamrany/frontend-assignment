import React, { useEffect, useRef, useState } from "react";
import type { Item } from "../App";
import Button from "./common/Button";
import clsx from "clsx";
import styles from "./itemFormModal.module.css";

interface Props {
  initialData?: Item;
  onSave: (data: Pick<Item, "title" | "subtitle">) => void;
  onClose: () => void;
}

const ItemFormModal: React.FC<Props> = ({ initialData, onSave, onClose }) => {
  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    subtitle: initialData?.subtitle ?? "",
  });

  const [errors, setErrors] = useState({
    title: "",
    subtitle: "",
  });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const validate = (): boolean => {
    const newErrors = {
      title: form.title.trim() ? "" : "Title is required",
      subtitle: form.subtitle.trim() ? "" : "Subtitle is required",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  const isDisabled = !form.title.trim() || !form.subtitle.trim();

  return (
    <div className={styles.overlay} onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles.title}>
          {initialData ? "Edit Item" : "Create New Item"}
        </h2>

        <div className={styles.inputGroup}>
          <div>
            <input
              ref={inputRef}
              value={form.title}
              onChange={handleChange("title")}
              placeholder="Title"
              className={clsx(styles.input, errors.title && styles.inputError)}
            />
            {errors.title && (
              <span className={styles.errorText}>{errors.title}</span>
            )}
          </div>

          <div>
            <input
              value={form.subtitle}
              onChange={handleChange("subtitle")}
              placeholder="Subtitle"
              className={clsx(
                styles.input,
                errors.subtitle && styles.inputError
              )}
            />
            {errors.subtitle && (
              <span className={styles.errorText}>{errors.subtitle}</span>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            onClick={onClose}
            variant="secondary"
            className={styles.cancelButton}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="secondary"
            className={clsx(
              styles.submitButton,
              isDisabled && styles.submitDisabled
            )}
          >
            {initialData ? "Update" : "Create"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ItemFormModal;
