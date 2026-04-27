import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "../layouts/main-layout";
import { SearchPage } from "../../presentation/pages/Search/searchPage";

export const AppRouter = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<div>Este es el router</div>} />
          <Route path="/search" element={<SearchPage/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )

}
