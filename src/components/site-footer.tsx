"use client";

import { useDemo } from "@/components/demo-provider";
import type { Role } from "@/types/domain";

export function SiteFooter() {
  const demo = useDemo();
  const role = demo.profile?.role;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          Builder Passport · ZEEK. Los formularios guardan datos de ejemplo en este navegador, no en
          un servidor. Sin datos de participantes reales; lo que se ve en listas y perfiles es un
          placeholder.
        </p>
        {role ? (
          <form className="role-switch">
            <label htmlFor="rol-ejemplo">Rol de ejemplo</label>
            <select
              id="rol-ejemplo"
              value={role}
              onChange={(event) => demo.setRole(event.target.value as Role)}
            >
              <option value="participant">Participante</option>
              <option value="judge">Juez</option>
              <option value="admin">Admin</option>
            </select>
          </form>
        ) : null}
      </div>
    </footer>
  );
}
