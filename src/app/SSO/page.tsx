import { Suspense } from "react";
import SSOLoginHandler from "./SSOLoginHandler";

export default function Page() {
    return (
        <Suspense fallback={<div>Đang xử lý đăng nhập...</div>}>
            <SSOLoginHandler />
        </Suspense>
    )
}
