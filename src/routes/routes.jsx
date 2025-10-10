import { Route, Routes } from "react-router-dom"

const MyRoutes = ()=>{
    return(
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/post" element={<PostRouter />} />
            </Routes>
        </>
    )
}

export default MyRoutes;