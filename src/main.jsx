import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles.css";
import { RouterProvider, createBrowserRouter, redirect } from "react-router-dom";
import { Home } from "./pages/home";
import { UserForm } from "./pages/user-form";
import { addUser, loadUsers } from "./utils/api";

const router = createBrowserRouter([
  {
    index: true,
    element: <Home />,
    loader: async () => ({ data: loadUsers() }),
    errorElement: <p>Не удалось загрузить список пользователей.</p>
  },
  {
    path: "/user/add",
    element: <UserForm />,
    action: async ({ request }) => {
      const formData = await request.formData();
      const payload = Object.fromEntries(formData.entries());
      await addUser(payload.fio);
	    return redirect("/");
    },
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
