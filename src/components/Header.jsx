
import React from 'react';
import { Link } from 'react-router-dom';
import Navba from './Navba.jsx';
import Logo from '../../src/assets/logo.webp';
import { User, ShoppingCart } from 'lucide-react';

const Header = () => {
    return (
        <header className="
    relative z-50 w-full
    overflow-visible
    text-white
fondo-tecnologico
    bg-white/[0.08]
    backdrop-blur-2x4
    backdrop-saturate-150

    border-b border-white/20
    shadow-[0_8px_32px_rgba(0,0,0,0.25)]
">

            <div className="mx-auto grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 overflow-visible px-5 py-2.5">


                <div className="justify-self-start">
                    <Link to="/">
                        <img
                            src={Logo}
                            alt="Logo de Macrosystem"
                            className="block w-[140px] md:w-[200px] h-auto object-contain"
                        />
                    </Link>
                </div>


                <div className="justify-self-center">
                    <Navba />
                </div>


                <div className="flex items-center justify-self-end gap-5">

                    <Link
                        to="/login"
                        aria-label="Mi cuenta"
                        className="flex items-center gap-2 text-white transition-colors hover:text-orange-400"
                    >
                        <User size={23} />
                        <span className="hidden lg:inline">
                            Mi cuenta
                        </span>
                    </Link>

                    <button
                        type="button"
                        aria-label="Mi carrito"
                        className="flex items-center gap-2 bg-transparent text-white cursor-pointer transition-colors hover:text-orange-400"
                    >
                        <ShoppingCart size={23} />
                        <span className="hidden lg:inline">
                            Mi carrito
                        </span>
                    </button>

                </div>

            </div>
        </header>
    );
};

export default Header;
