
import React from 'react';
import MenuItems from './MenuItems';

const Dropdown = ({ submenus, dropdown, depthLevel }) => {

    const newDepthLevel = depthLevel + 1;

    const dropdownClass = newDepthLevel > 1
        ? 'left-full top-[-7px]'
        : 'right-0 left-auto top-full';

    return (
        <ul
            className={`
                absolute
                z-50
                min-w-40
                list-none
                rounded-lg
                bg-white
                py-2
                text-black
                shadow-[0_10px_15px_-3px_#ddd,0_4px_6px_-2px_#ddd]
                ${dropdownClass}
                ${dropdown ? 'block' : 'hidden'}
            `}
        >
            {submenus.map((submenu, index) => (
                <MenuItems
                    items={submenu}
                    key={index}
                    depthLevel={newDepthLevel}
                />
            ))}
        </ul>
    );
};

export default Dropdown;
