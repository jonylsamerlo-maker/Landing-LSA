<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  servicios: {
    type: Array,
    default: () => []
  }
});

const enviando = ref(false);
const enviado = ref(false);
const motivoActivo = ref('interpretacion');
const contextoActivo = ref('medico');
const urgenciaActiva = ref('esta semana');

const formulario = ref({
  nombre: '',
  email: '',
  telefono: '',
  mensaje: ''
});

const campos = [
  {
    id: 'nombre',
    type: 'text',
    placeholder: 'Ingrese su nombre',
    required: true
  },
  {
    id: 'email',
    type: 'email',
    placeholder: 'Ingrese su email',
    required: true
  },
  {
    id: 'telefono',
    type: 'tel',
    placeholder: 'Ingrese su teléfono',
    required: false
  }
];

const contextos = [
  'médico',
  'judicial',
  'educativo',
  'laboral',
  'evento'
];

const urgencias = [
  'hoy',
  'esta semana',
  'este mes'
];

const detallesPorServicio = {
  interpretacion: 'Necesito una persona intérprete de LSA',
  capacitacion: 'Quiero capacitar a mi equipo en comunicación accesible',
  subtitulado: 'Necesito adaptar contenido audiovisual',
  acompanamiento: 'Busco orientación para una situación puntual'
};

const motivosFallback = [
  {
    id: 'interpretacion',
    titulo: 'Interpretación'
  },
  {
    id: 'capacitacion',
    titulo: 'Capacitación'
  },
  {
    id: 'acompanamiento',
    titulo: 'Acompañamiento'
  }
];

const motivos = computed(() => {
  const servicios = props.servicios.length > 0
    ? props.servicios
    : motivosFallback;

  return servicios.map((servicio) => ({
    id: servicio.id,
    label: servicio.titulo,
    detalle:
      detallesPorServicio[servicio.id] ||
      `Necesito información sobre ${servicio.titulo}`,
    precio: servicio.precio
  }));
});

const motivoSeleccionado = computed(() =>
  motivos.value.find((motivo) => motivo.id === motivoActivo.value) ||
  motivos.value[0]
);

const precioSeleccionado = computed(() => {
  if (!motivoSeleccionado.value?.precio) {
    return '';
  }

  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(motivoSeleccionado.value.precio);
});

const progresoFormulario = computed(() => {
  const camposCompletos = [
    formulario.value.nombre,
    formulario.value.email,
    formulario.value.mensaje
  ].filter((valor) => valor.trim().length > 0).length;

  return Math.round((camposCompletos / 3) * 100);
});

const mensajeSugerido = computed(() =>
  `${motivoSeleccionado.value.detalle} para un contexto ${contextoActivo.value}. La necesidad sería para ${urgenciaActiva.value}. Me gustaría recibir información sobre disponibilidad, modalidad y próximos pasos.`
);

const usarMensajeSugerido = () => {
  formulario.value.mensaje = mensajeSugerido.value;
  enviado.value = false;
};

const handleSubmit = () => {
  enviando.value = true;
  enviado.value = false;

  window.setTimeout(() => {
    const mensaje = [
      `Hola, soy ${formulario.value.nombre}.`,
      `Email: ${formulario.value.email}.`,
      formulario.value.telefono
        ? `Telefono: ${formulario.value.telefono}.`
        : '',
      formulario.value.mensaje
    ].filter(Boolean).join('\n');

    window.open(
      `https://wa.me/5491139248986?text=${encodeURIComponent(mensaje)}`,
      '_blank',
      'noopener,noreferrer'
    );

    enviando.value = false;
    enviado.value = true;
    formulario.value = {
      nombre: '',
      email: '',
      telefono: '',
      mensaje: ''
    };
  }, 900);
};
</script>

<template>
  <section class="contacto">
    <h1>Contacto</h1>
    <div class="contact-hero">

  <div class="pulse-circle"></div>

  <span>Comunicación accesible en LSA</span>

</div>

    <p>
      ¿Necesitás más información?
      Completá el formulario y nos comunicaremos con vos.
    </p>

    <form
      class="contact-form"
      @submit.prevent="handleSubmit"
    >
      <div
        class="form-progress"
        aria-hidden="true"
      >
        <span :style="{ width: `${progresoFormulario}%` }" />
      </div>

      <input
        v-for="campo in campos"
        :key="campo.id"
        v-model="formulario[campo.id]"
        :type="campo.type"
        :placeholder="campo.placeholder"
        :required="campo.required"
      >

      <div class="lsa-builder">
        <div class="builder-header">
          <span>Consulta LSA</span>
          <Transition
            name="swap"
            mode="out-in"
          >
            <strong :key="motivoSeleccionado.id">
              {{ motivoSeleccionado.label }}
            </strong>
          </Transition>
        </div>

        <div
          class="option-group"
          aria-label="Motivo de consulta"
        >
          <button
            v-for="motivo in motivos"
            :key="motivo.id"
            type="button"
            :class="{ active: motivoActivo === motivo.id }"
            @click="motivoActivo = motivo.id"
          >
            {{ motivo.label }}
          </button>
        </div>

        <Transition
          name="slide-fade"
          mode="out-in"
        >
          <p
            v-if="precioSeleccionado"
            :key="precioSeleccionado"
            class="price-hint"
          >
            Valor de referencia: {{ precioSeleccionado }}
          </p>
        </Transition>

        <label class="select-field">
          Contexto
          <select v-model="contextoActivo">
            <option
              v-for="contexto in contextos"
              :key="contexto"
              :value="contexto"
            >
              {{ contexto }}
            </option>
          </select>
        </label>

        <label class="select-field">
          Cuándo
          <select v-model="urgenciaActiva">
            <option
              v-for="urgencia in urgencias"
              :key="urgencia"
              :value="urgencia"
            >
              {{ urgencia }}
            </option>
          </select>
        </label>

        <Transition
          name="slide-fade"
          mode="out-in"
        >
          <div
            :key="mensajeSugerido"
            class="message-preview"
          >
            {{ mensajeSugerido }}
          </div>
        </Transition>

        <button
          class="use-message"
          type="button"
          @click="usarMensajeSugerido"
        >
          Usar este mensaje
        </button>
      </div>

      <textarea
        v-model="formulario.mensaje"
        placeholder="Escriba su mensaje"
        rows="6"
        required
      />

      <button
        class="submit-button"
        type="submit"
        :disabled="enviando"
      >
        <span>{{ enviando ? 'Enviando...' : 'Enviar' }}</span>
      </button>

      <Transition name="pop">
        <p
          v-if="enviado"
          class="success-message"
        >
          Mensaje preparado correctamente en WhatsApp.
        </p>
      </Transition>
    </form>
  </section>
</template>

<style src="./Contacto.css"></style>
