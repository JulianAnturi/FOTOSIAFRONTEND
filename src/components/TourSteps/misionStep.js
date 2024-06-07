export const MisionItems = [
    {
        content: <div><strong><h2>Agregar misión</h2></strong><p>Tendrás un botón específico para poder crear tus misiones.</p></div>,
        placement: 'left',
        target: '[data-tour-step-general="paso-1"]'
    },
    {
        content: <div><strong><h2>Filtros</h2></strong><p>Tendrás una cantidad de filtros a tu disposición, esto te ayudará a buscar tu contenido de mejor manera.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-general="paso-2"]'
    },
    {
        content: <div><strong><h2>Búsqueda</h2></strong><p>Puedes buscar por el nombre que contenga la misión. Después de escribir el resultado, debes presionar el botón de la lupa, y si borras todo el recuadro automaticamente volverá a mostrar todos los resultados.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-general="paso-2-2"]'
    },
    {
        content: <div><strong><h2>Estados</h2></strong><p>Filtra por el estado en que se encuentren las misiones.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-general="paso-2-3"]'
    },
    {
        content: <div><strong><h2>Fechas</h2></strong><p>Puedes tener un rango de fechas para poder buscar mas rapidamente tus misiones, por defecto, se encuentra en el mes actual.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-general="paso-2-4"]'
    },
    {
        content: <div><strong><h2>Tabla de misiones</h2></strong><p>Tienes la tabla de misiones. que se han creado en el trancurso del uso de la pagina web.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-mision="paso-3"]'
    },
];

// ------------------------------------------------------ create mision pages ------------------------------------------------------

export const MisionItemsPage1 = [
    {
        content: <div><strong><h2>   Nombre </h2></strong><p> Ingresa el nombre de la misión.      </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-1"]'
    },
    {
        content: <div><strong><h2>   Descripción </h2></strong><p> Ingresa una breve descripción de la misión.      </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-2"]'
    },
    {
        content: <div><strong><h2>   Fecha inicial </h2></strong><p> Fecha en la que deseas que inicie tu misión.      </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-3"]'
    },
    {
        content: <div><strong><h2>   Fecha final  </h2></strong><p>Fecha en la que deseas que termine tu misión.      </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-4"]'
    },
    {
        content: <div><strong><h2>   Número de semanas </h2></strong><p> Este campo se llena automaticamente cuando se establecen los campos de fecha inicial y fecha final.      </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-5"]'
    },
    {
        content: <div><strong><h2>   Misión contiene imágenes </h2></strong><p> Algunas misiones pueden no contener imágenes, señala esta opción si quieres que la misión contenga imágenes. </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-6"]'
    },
    {
        content: <div><strong><h2> Guardar </h2></strong><p> Este botón guarda el registro del formulario, posteriormente aparecerá un botón para continuar con el siguiente paso. </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page1="paso-7"]'
    },
];
export const MisionItemsPage2 = [
    {
        content: <div><strong><h2>  Modelos  </h2></strong><p> selecciona un modelo.</p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page2="paso-1"]'
    },
    {
        content: <div><strong><h2>    </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page2="paso-2"]'
    },
    {
        content: <div><strong><h2>    </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page2="paso-2"]'
    },
    {
        content: <div><strong><h2>    </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page2="paso-2"]'
    },
    {
        content: <div><strong><h2>    </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page2="paso-2"]'
    },

];
export const MisionItemsPage3 = [
    {
        content: <div><strong><h2>    </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page3="paso-1"]'
    },
];
export const MisionItemsPage4 = [
    {
        content: <div><strong><h2>   </h2></strong><p>       </p></div>,
        placement: 'left',
        target: '[data-tour-step-mision-page4="paso-1"]'
    },
];