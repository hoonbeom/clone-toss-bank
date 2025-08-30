import Home from '@/pages/home';
import { BrowserRouter, Routes, Route } from 'react-router';

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<Home />} />
                <Route path="about" element={<div>about</div>} />
            </Routes>
        </BrowserRouter>
    );
}
