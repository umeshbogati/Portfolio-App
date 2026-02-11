import {Link} from "react-router-dom";
import "./Header.css";
import type { JSX } from "react";

function Header(): JSX.Element {
    return (
        <header className="header">
            <h2>My portfolio</h2>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>

        </header>
    );
}
export default Header;