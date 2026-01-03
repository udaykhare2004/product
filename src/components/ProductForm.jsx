import { useEffect, useState } from "react";

export default function ProductForm({ onSave, editProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editProduct) setForm(editProduct);
  }, [editProduct]);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name required";
    if (!form.price) errs.price = "Price required";
    if (!form.category) errs.category = "Category required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
    setForm({ name: "", price: "", category: "", stock: "", description: "" });
  };

  return (
    <form onSubmit={submit} className="form">
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      {errors.name && <span>{errors.name}</span>}

      <input type="number" placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} />
      {errors.price && <span>{errors.price}</span>}

      <input placeholder="Category" value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })} />
      {errors.category && <span>{errors.category}</span>}

      <input type="number" placeholder="Stock" value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })} />

      <textarea placeholder="Description"
        onChange={e => setForm({ ...form, description: e.target.value })}
        value={form.description} />

      <button type="submit">{editProduct ? "Update" : "Add"} Product</button>
    </form>
  );
}
