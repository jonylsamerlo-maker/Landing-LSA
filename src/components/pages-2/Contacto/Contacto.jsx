import { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import ContactoVue from './Contacto.vue';

function Contacto({ servicios }) {

  const contactoRef = useRef(null);

  useEffect(() => {

    if (!contactoRef.current) {
      return undefined;
    }

    const app = createApp(ContactoVue, { servicios });

    app.mount(contactoRef.current);

    return () => {
      app.unmount();
    };

  }, [servicios]);

  return <div ref={contactoRef} />;
}

export default Contacto;
