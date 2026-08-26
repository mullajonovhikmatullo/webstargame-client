import {Navigation} from "./Navigation.tsx";
import {Outlet} from "react-router-dom";

export const StudentLayout = () => {
    return (
        <div>
            <Navigation/>
            <main className="container mx-auto px-4 py-6">
                <Outlet/>
            </main>
        </div>
    );
};
