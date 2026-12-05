import Link from "next/link";

export const metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de Builder Passport, la plataforma de ZEEK para crear perfiles, formar equipos y entregar proyectos.",
  alternates: { canonical: "/privacidad" },
};

const contactEmail = "zeekcostarica@gmail.com";

export default function PrivacyPage() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="kicker legal-back">
        ← Volver al inicio
      </Link>

      <h1 className="page-title">Política de privacidad de Builder Passport</h1>
      <p className="kicker">Última actualización: 4 de diciembre de 2026</p>

      <p className="lead">
        Builder Passport es la plataforma de ZEEK para participar en sus
        eventos: crear un perfil, formar equipos y entregar proyectos. ZEEK es
        la responsable de los datos que se guardan aquí. Si tenés dudas,
        escribinos a <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>

      <section>
        <h2>Qué datos guardamos</h2>
        <ul>
          <li>
            <strong>Cuenta:</strong> nombre, correo y contraseña (guardada
            cifrada). Si entrás con Google, recibimos solo tu nombre y tu
            correo.
          </li>
          <li>
            <strong>Perfil:</strong> usuario, foto, bio, ciudad, organización,
            habilidades y tus links de GitHub, LinkedIn o portafolio, además de
            si estás buscando equipo.
          </li>
          <li>
            <strong>Participación:</strong> el equipo al que pertenecés y el
            proyecto que entrega tu equipo (nombre, descripción y links).
          </li>
          <li>
            <strong>Jueces:</strong> las notas y comentarios que ponen a cada
            proyecto.
          </li>
          <li>
            <strong>Consentimiento:</strong> si aceptaste o no compartir tus
            datos con patrocinadores, y cuándo.
          </li>
        </ul>
      </section>

      <section>
        <h2>Para qué los usamos</h2>
        <ul>
          <li>
            Para que funcione la plataforma: iniciar sesión, armar equipos,
            entregar y calificar proyectos.
          </li>
          <li>
            Para organizar el evento y comunicarnos con vos, por ejemplo para
            recuperar tu contraseña.
          </li>
          <li>
            Solo si nos das tu consentimiento, para compartir tu perfil con los
            patrocinadores del evento. Podés cambiar esa decisión cuando quieras
            desde tu perfil.
          </li>
        </ul>
      </section>

      <section>
        <h2>Quién puede verlos</h2>
        <ul>
          <li>
            Tu perfil público lo ven los usuarios con sesión iniciada, y nunca
            muestra tu correo.
          </li>
          <li>Los participantes nunca ven las notas de los jueces.</li>
          <li>
            ZEEK puede exportar los datos de participantes y proyectos para
            organizar el evento. A los patrocinadores solo les llegan los datos
            de quienes aceptaron compartirlos.
          </li>
        </ul>
      </section>

      <section>
        <h2>Servicios que usamos</h2>
        <p>
          Guardamos la información con proveedores externos: Vercel (alojamiento
          y fotos), Neon (base de datos), Sentry (registro de errores), Google
          (inicio de sesión con Google) y Resend (correos). No vendemos tus
          datos.
        </p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Podés ver y editar tu perfil en cualquier momento. Si querés pedir una
          copia de tus datos, corregirlos o borrar tu cuenta, escribinos a{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Tratamos tus
          datos según la Ley 8968 de Protección de la Persona frente al
          Tratamiento de sus Datos Personales de Costa Rica.
        </p>
      </section>

      <section>
        <h2>Cambios</h2>
        <p>
          Si cambiamos esta política, actualizamos la fecha de arriba y te
          avisamos en la plataforma.
        </p>
      </section>

      <p>
        También podés leer los <Link href="/terminos">Términos de uso</Link>.
      </p>

      <p className="hint" style={{ marginTop: "2rem" }}>
        <Link href="/" className="legal-back">
          Volver a Builder Passport
        </Link>
      </p>
    </div>
  );
}
