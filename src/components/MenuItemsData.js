
export const menuItemsData = [
    {
        title: 'Inicio',
        to: '/'
    },
    {
        title: 'Productos',
        submenu: [
            {
                title: 'Conectividad',
                to: '/conectividad',
                submenu: [
                    { title: 'TP-Link' },
                    { title: 'Mercusys' }
                ]
            },
            {
                title: 'Accesorios'
            },
            {
                title: 'Impresión'
            },
            {
                title: 'Periféricos',
                submenu: [
                    { title: 'Teclados' },
                    { title: 'Mouse' },
                    { title: 'Combos' },
                    { title: 'Parlantes' }
                ]
            },
            {
                title: 'Componentes de PC',
                submenu: [
                    { title: 'Placas de video' },
                    { title: 'Procesadores' },
                    { title: 'Discos sólidos' },
                    { title: 'Memoria RAM PC' },
                    { title: 'Fuentes' },
                    { title: 'Motherboards' },
                    { title: 'Gabinetes' }
                ]
            }
        ]
    },
    {
        title: 'Contacto',
        to: '/contacto'
    },
    {
        title: 'Políticas de devolución',
        to: '/politicaDevolucion'
    },
    {
        title: 'Políticas de envío',
        to: '/politicaEnvio'
    }
];
