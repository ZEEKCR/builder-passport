import Link from "next/link";

export const metadata = {
  title: "Términos de uso",
  description:
    "Términos de uso de Builder Passport, la plataforma de ZEEK para crear perfiles, formar equipos y entregar proyectos.",
  alternates: { canonical: "/terminos" },
};

const contactEmail = "zeekcostarica@gmail.com";

export default function TermsPage() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="kicker legal-back">
        ← Volver al inicio
      </Link>

      <h1 className="page-title">Términos de uso de Builder Passport</h1>
      <p className="kicker">Última actualización: 4 de diciembre de 2026</p>

      <p className="lead">
        Estos términos explican cómo podés usar Builder Passport, la plataforma
        de ZEEK para participar en el Builder Challenge. Al crear una cuenta,
        aceptás estos términos. Si tenés dudas, escribinos a{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>

      <section>
        <h2>Qué es Builder Passport</h2>
        <p>
          Builder Passport es la plataforma de ZEEK para el Builder Challenge
          del Innovation &amp; Impact Day: crear un perfil, formar un equipo y
          entregar un proyecto. Las fechas del challenge, del cierre de entregas
          y del Demo Day están por confirmar con ZEEK. Cuando se publiquen,
          aparecen en la plataforma.
        </p>
      </section>

      <section>
        <h2>Tu cuenta</h2>
        <ul>
          <li>
            Cada persona tiene su propia cuenta. No compartás tu contraseña.
          </li>
          <li>
            Los datos que nos das (nombre, correo y el resto del perfil) tienen
            que ser verídicos.
          </li>
          <li>
            Podés registrarte con correo y contraseña, o entrar con Google.
          </li>
          <li>
            Cuidá tu contraseña. Si la olvidás, podés recuperarla desde la
            plataforma.
          </li>
        </ul>
      </section>

      <section>
        <h2>Equipos y proyectos</h2>
        <ul>
          <li>
            Para entregar un proyecto tenés que estar en un equipo de 3 a 6
            personas. El máximo es 6. Una persona solo puede estar en un equipo
            por evento.
          </li>
          <li>
            El contenido del proyecto es de tu equipo. No subás material de
            otras personas sin permiso.
          </li>
          <li>
            Al enviar un proyecto, das permiso a ZEEK para mostrarlo a los
            jueces y, después del cierre, en la galería a las personas con
            sesión iniciada.
          </li>
          <li>
            Si aceptaste compartir tus datos con patrocinadores, ZEEK también
            puede compartir tu perfil con ellos. Esa decisión la podés cambiar
            en tu perfil. A los patrocinadores solo les llegan los datos de
            quienes aceptaron.
          </li>
        </ul>
      </section>

      <section>
        <h2>Uso aceptable</h2>
        <p>Usá la plataforma de buena fe. No está permitido:</p>
        <ul>
          <li>Usarla para algo ilegal o para dañar a otras personas.</li>
          <li>Publicar contenido ofensivo, spam o engañoso.</li>
          <li>
            Intentar vulnerar la seguridad, el acceso o el funcionamiento de la
            plataforma.
          </li>
          <li>
            Hacerte pasar por otra persona o usar una cuenta que no es tuya.
          </li>
        </ul>
      </section>

      <section>
        <h2>Calificación y decisiones</h2>
        <p>
          Después del cierre, jueces invitados por ZEEK califican los proyectos
          enviados según los criterios publicados: Problema, Solución, Ejecución
          técnica, Impacto y Presentación. Las personas participantes no ven las
          notas de los jueces. Las decisiones de los jueces y de ZEEK sobre la
          calificación y la organización del evento son las que aplican.
        </p>
      </section>

      <section>
        <h2>Suspensión de cuentas</h2>
        <p>
          ZEEK puede suspender o cerrar una cuenta si se incumplen estos
          términos o si hace falta para proteger la plataforma o a las demás
          personas. Si pasa, te avisamos por correo o por otro medio de
          contacto.
        </p>
      </section>

      <section>
        <h2>Disponibilidad</h2>
        <p>
          Hacemos lo posible para que Builder Passport esté disponible, pero no
          podemos garantizar que no haya interrupciones o errores. ZEEK no se
          hace responsable por daños que vengan de un uso de la plataforma fuera
          de su control razonable, ni por la indisponibilidad temporal del
          servicio.
        </p>
      </section>

      <section>
        <h2>Privacidad</h2>
        <p>
          El tratamiento de tus datos se explica en la{" "}
          <Link href="/privacidad">Política de privacidad</Link>.
        </p>
      </section>

      <section>
        <h2>Cambios</h2>
        <p>
          Si cambiamos estos términos, actualizamos la fecha de arriba y te
          avisamos en la plataforma.
        </p>
      </section>

      <section>
        <h2>Ley aplicable</h2>
        <p>Estos términos se rigen por las leyes de Costa Rica.</p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p>
          Para cualquier consulta, escribinos a{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </section>

      <p className="hint" style={{ marginTop: "2rem" }}>
        <Link href="/" className="legal-back">
          Volver a Builder Passport
        </Link>
      </p>
    </div>
  );
}
