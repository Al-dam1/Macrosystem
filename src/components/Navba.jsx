
import React from 'react';
import MenuItems from './MenuItems';
import { menuItemsData } from './MenuItemsData';

const Navba = () => {
    const depthLevel = 0;

    return (
        <nav className="relative z-50 overflow-visible">
            <ul className="flex flex-wrap items-center overflow-visible list-none">

                {menuItemsData.map((menu, index) => (
                    <MenuItems
                        items={menu}
                        key={index}
                        depthLevel={depthLevel}
                    />
                ))}

            </ul>
            
        </nav>
    );
};

export default Navba;
