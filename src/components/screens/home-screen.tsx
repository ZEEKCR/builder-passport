"use client";

import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { useDemo } from "@/components/demo-provider";
import { EventDates, EventKicker, LiveLink } from "@/components/event-bits";
import { eventStatus } from "@/lib/event";

export function HomeScreen() {
  const demo = useDemo();
  const status = eventStatus(new Date());
  const signedIn = demo.ready && demo.profile;

  return (
    <>
      <section className="hero">
        <div className="hero-rail" aria-hidden="true" />
        <div className="wrap hero-inner">
          <EventKicker status={status} />
          {signedIn ? (
            <>
              <h1>Seguí con tu equipo y el proyecto.</h1>
              <p className="lead">
                El cierre de entregas es el 11 de diciembre a las 23:59, hora de Costa Rica. Desde
                acá podés ir al perfil, al equipo o al proyecto.
              </p>
              <Countdown />
              <LiveLink />
              {demo.profile?.role === "participant" ? (
                <div className="btn-row">
                  <Link className="btn btn-primary" href="/proyecto">
                    Abrí mi proyecto
                  </Link>
                  <Link className="btn btn-secondary" href="/equipo">
                    Ver mi equipo
                  </Link>
                  <Link className="btn btn-ghost" href="/perfil">
                    Editar perfil
                  </Link>
                </div>
              ) : (
                <div className="btn-row">
                  <Link className="btn btn-primary" href="/proyectos">
                    Ver proyectos
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
              <h1>The future is built together.</h1>
              <p className="lead">
                El Builder Passport es la plataforma del Builder Challenge del Innovation &amp;
                Impact Day: creá tu perfil, formá un equipo de 3 a 6 personas y entregá el proyecto
                antes del 11 de diciembre.
              </p>
              <div className="btn-row">
                <Link className="btn btn-primary" href="/registro">
                  Creá tu perfil
                </Link>
                <Link className="btn btn-secondary" href="/login">
                  Iniciá sesión
                </Link>
              </div>
              <LiveLink />
            </>
          )}
          <EventDates />
        </div>
      </section>
      {signedIn ? null : (
        <>
          <section className="section">
            <div className="wrap">
              <h2>Cómo participa tu equipo</h2>
              <div className="steps">
                <div className="step">
                  <p className="num">1</p>
                  <h3>Creá tu perfil</h3>
                  <p>
                    Registro con correo y contraseña. En el perfil se editan los datos y, si aplica,
                    se activa «busco equipo».
                  </p>
                </div>
                <div className="step">
                  <p className="num">2</p>
                  <h3>Formá un equipo de 3 a 6</h3>
                  <p>
                    Creá uno y compartí el código, o unite con un link. Un equipo de 1 o 2 puede
                    existir mientras se arma; para entregar hacen falta al menos tres personas.
                  </p>
                </div>
                <div className="step">
                  <p className="num">3</p>
                  <h3>Entregá el proyecto</h3>
                  <p>
                    Nombre, problema, solución y una URL válida del repositorio. Los jueces
                    califican por criterios después del cierre.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="section" style={{ borderBottom: 0 }}>
            <div className="wrap">
              <h2>Qué pide la entrega</h2>
              <p className="lead">
                Nombre, problema, solución y una URL válida del repositorio. El video, la demo y las
                diapositivas van como links (YouTube, Loom o Drive); no se suben videos a la
                plataforma. Los criterios de calificación son: Problema, Solución, Ejecución
                técnica, Impacto y Presentación.
              </p>
            </div>
          </section>
        </>
      )}
    </>
  );
}
