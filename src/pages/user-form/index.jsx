import { ChangeEvent, useState } from "react";
import s from "./user-form.module.css";
import { Form } from "react-router-dom";

export const UserForm = () => {
    const [name, setName] = useState("");

  const handleInputChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div className={s.form}>
      <h1 className={s.header}>Добавить пользователя:</h1>
      <Form className={s.card} method="post" action="/user/add">
        <label className={s.label}>
          Ваше имя:
          <input
            className={s.input}
            name="fio"
            type="text"
            value={name ?? ''}
            onChange={handleInputChange}
          />
        </label>
        <button type="submit">Добавить</button>
      </Form>
    </div>
  );
}