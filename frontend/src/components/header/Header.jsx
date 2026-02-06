import React from "react";
import { Menubar } from "primereact/menubar";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
    const navigate = useNavigate();

    const items = [
        {
            label: "Home",
            icon: "pi pi-home",
            command: () => navigate("/"),
        },
        {
            label: "Clientes",
            icon: "pi pi-users",
            command: () => navigate("/clientes"),
        },
    ];

    return (
        <div className="header">
            <Menubar model={items}/>
        </div>
    );
};

export default Header;
