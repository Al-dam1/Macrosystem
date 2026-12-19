
import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Dropdown from './Dropdown';

const MenuItems = ({ items, depthLevel }) => {

    const [dropdown, setDropdown] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (event) => {
            if (
                dropdown &&
                ref.current &&
                !ref.current.contains(event.target)
            ) {
                setDropdown(false);
            }
        };

        document.addEventListener('mousedown', handler);
        document.addEventListener('touchstart', handler);

        return () => {
            document.removeEventListener('mousedown', handler);
            document.removeEventListener('touchstart', handler);
        };
    }, [dropdown]);

    const onMouseEnter = () => {
        setDropdown(true);
    };

    const onMouseLeave = () => {
        setDropdown(false);
    };

    return (
        <li
            ref={ref}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="relative text-base"
        >
            {items.submenu ? (
                <>
                    <button
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={dropdown}
                        onClick={() => setDropdown((prev) => !prev)}
                        className="flex w-full items-center border-0 bg-transparent px-4 py-[0.7rem] text-base text-inherit cursor-pointer"
                    >
                        {items.title}

                        {depthLevel > 0 ? (
                            <span className="ml-[5px]">&raquo;</span>
                        ) : (
                            <span className="
                                ml-[5px]
                                inline-block
                                after:content-['']
                                after:inline-block
                                after:ml-[0.28em]
                                after:align-[0.09em]
                                after:border-t-[0.42em]
                                after:border-x-[0.32em]
                                after:border-x-transparent
                                after:border-t-current
                            " />
                        )}
                    </button>

                    <Dropdown
                        submenus={items.submenu}
                        dropdown={dropdown}
                        depthLevel={depthLevel}
                    />
                </>
            ) : (
                <Link
                    to={items.to || '#'}
                    className="block px-4 py-[0.7rem] text-base text-inherit no-underline"
                >
                    {items.title}
                </Link>
            )}
        </li>
    );
};

export default MenuItems;
