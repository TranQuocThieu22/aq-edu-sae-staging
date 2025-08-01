
"use client";
import { Feat_Authenticate_Login } from "aq-fe-framework/modules-features";
import { useRouter } from "next/navigation";

export default function Page() {
    const router = useRouter();
    return (
        <Feat_Authenticate_Login
            redirectUrlAfterLogin="/admin/dashboard"
            onSuccess={(data) => {
                if (data?.data?.roleIds?.[0] === 1) {
                    router.push("/student/activity-planning");
                } else {
                    router.push("/admin/dashboard");
                }
            }}
        />
    );
}

