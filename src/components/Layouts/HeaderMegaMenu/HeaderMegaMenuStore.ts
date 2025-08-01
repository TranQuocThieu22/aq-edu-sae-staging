import { createGenericStore } from "@/stores/useS_GenericObject";

interface I {
    name?: string;
}

const useHeaderMegaMenuStore = createGenericStore<I>({ name: "Đăng ký khóa học" }, 'HeaderMegaMenuStore');

export default useHeaderMegaMenuStore