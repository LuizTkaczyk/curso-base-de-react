import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import { About } from "./pages/About"
import { Detail } from "./pages/Detail"
import { Home } from "./pages/Home"
import { Login } from "./pages/public/Login"
import { AppLayout } from "./shared/layout/AppLayout"
import { useIsAuthenticated } from "./shared/contexts/AuthContext"

export const AppRoutes = () => {

    const isAuthenticated = useIsAuthenticated();
    return (
        <BrowserRouter>
            <div>
                {isAuthenticated && (
                    <AppLayout>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/sobre" element={<About />} />
                            <Route path="/detalhe/:id" element={<Detail />} />

                            {/* <Route path="*" element={<NotFound />} /> */}
                            <Route path="*" element={<Navigate to={'/'} />} />
                        </Routes>
                    </AppLayout>
                )}

                {!isAuthenticated && (
                    <Routes>
                        <Route path="*" element={<Login></Login>} />
                    </Routes>
                )}
            </div>
        </BrowserRouter>
    )
}