import "./App.css";
import { RouterProvider } from "react-router";
import router from "@/routes";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./features/auth/authSlice";
import { useGetMeQuery } from "./features/auth/authApi";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (auth) {
      const { accessToken, user } = JSON.parse(auth);
      dispatch(login({ token: accessToken, user, refreshToken: user.refreshToken }));
      // router.navigate("/");
    }
  }, [dispatch]);

  // Theme mode
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme) {
      const html = document.documentElement;
      html.classList.add(theme);
    }
  }, []);

  // Skip the query until token is available
  const { data: me, isLoading, isSuccess, isError, error } = useGetMeQuery(undefined, {
    skip: !token
  });
  // console.log("me", me);
  // if (isSuccess) {
  //   console.log("isSuccess me", me);
  //   dispatch(login({ token: token, user: me.user, refreshToken: me.user.refreshToken }));
  // }
  // if (isError) {
  //   console.log("error me", error);
  //   router.navigate("/login");
  // }

  return (
    <>
      <RouterProvider router={router} />
      {/* Toast Container */}
      <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
    </>
  );
}

export default App;
