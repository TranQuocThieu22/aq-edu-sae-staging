
// app/logonSSO/page.tsx (App Router)
"use client";

import { useS_authenticate } from "aq-fe-framework/modules-features";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SSOLoginHandler() {
    const authStore = useS_authenticate()
    const searchParams = useSearchParams();
    const router = useRouter();
    const [messError, setMessError] = useState("");
    const studentCode = searchParams.get("code");
    const token = searchParams.get("token");
    useEffect(() => {
        if (studentCode && token) {
            loginSSO(studentCode, token);
        } else {
            setMessError("Thông tin đăng nhập không hợp lệ");
        }
    }, []);

    async function loginSSO(studentCode: string, token: string) {
        try {
            const body = new URLSearchParams();
            body.set("Authorization", `Bearer ${token}`);

            const res = await fetch(
                `https://vp.aqtech.edu.vn:4240/CoreApi/api/account/SignInWithToken?code=${studentCode}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: body.toString(),
                }
            );

            const data = await res.json();

            if (data?.isSuccess && data?.data?.token) {
                // Lưu token mới vào localstorage
                authStore.setProperty("token", data?.data?.token)

                // Lưu thông tin vào local/session storage
                sessionStorage.setItem("CURRENT_USER", JSON.stringify(data.data));
                sessionStorage.setItem("role", data.data.roleIds[0]);

                // Điều hướng tùy theo role
                if (data.data.roleIds[0] === 1) {
                    router.push("/student/activity-planning");
                } else {
                    router.push("/admin/dashboard");
                }
            } else {
                setMessError("Đăng nhập không thành công");
            }
        } catch (error) {
            console.error(error);
            setMessError("Lỗi khi gọi API đăng nhập");
        }
    }

    return (
        <div>
            <h2>Đang đăng nhập bằng SSO...</h2>
            {/* <Text>  Student Code: {studentCode}</Text>
            <Text>token: {token}</Text> */}
            {messError && <p style={{ color: "red" }}>{messError}</p>}
        </div>
    );
}
