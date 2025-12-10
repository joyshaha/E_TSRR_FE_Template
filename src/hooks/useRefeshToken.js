import { useEffect, useState } from "react";
import { useRefreshTokenMutation } from "../features/auth/authApi";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useSelector } from "react-redux";

export default function useRefeshToken() {
    const [isRefreshed, setIsRefreshed] = useState(false);
    const auth = useSelector((state) => state.auth);
    const getMe = useSelector((state) => state.getMe.data.user);
    console.log("getMe", getMe);
    const {token, user, refreshToken: refresh_token} = auth;
    const dispatch = useDispatch();
    const [refreshToken, {data, isLoading, isSuccess, isError, error }] = useRefreshTokenMutation();
    useEffect(() => {
        if (refresh_token) {
            try {
                refreshToken({refreshToken: refresh_token}).unwrap().then((data) => {
                    dispatch(login({ token: data.accessToken, user: user, refreshToken: data.refreshToken }));
                    setIsRefreshed(true);
                });
            } catch (error) {
                console.log("Refresh token error", error);
                setIsRefreshed(false);
            }
        }
    }, [refresh_token]);
    return isRefreshed;
}