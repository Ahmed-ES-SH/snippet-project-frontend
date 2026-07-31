"use client";

import "@/app/lib/request-interceptor";
//import "@/app/lib/refresh-interceptor";
import { AuthSlice } from "../store/AuthSlice";
import { useEffect } from "react";
import { Axios } from "../lib/Client";
import { AUTH_API } from "../constants/auth.api";

export default function InterceptorsProvider() {
  const { setUser } = AuthSlice();
  useEffect(() => {
    async function fetch() {
      try {
        const response = await Axios.get(AUTH_API.ME);
        if (response.data) setUser(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetch();
  }, []);

  return null;
}
