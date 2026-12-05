-- Regla: una persona solo puede estar en un equipo por evento.
-- `team_members` no guarda event_id, así que el evento se obtiene del equipo.
-- El índice único no puede expresarlo directamente; este trigger lo garantiza
-- a nivel de base de datos.

CREATE OR REPLACE FUNCTION enforce_one_team_per_event()
RETURNS trigger AS $$
DECLARE
  new_event uuid;
BEGIN
  SELECT event_id INTO new_event FROM teams WHERE id = NEW.team_id;

  IF new_event IS NULL THEN
    RAISE EXCEPTION 'El equipo % no existe', NEW.team_id;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM team_members tm
    JOIN teams t ON t.id = tm.team_id
    WHERE tm.user_id = NEW.user_id
      AND t.event_id = new_event
      AND tm.team_id <> NEW.team_id
  ) THEN
    RAISE EXCEPTION 'La persona ya pertenece a un equipo de este evento'
      USING ERRCODE = '23505',
            CONSTRAINT = 'team_members_one_team_per_event';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
DROP TRIGGER IF EXISTS team_members_one_team_per_event ON team_members;
--> statement-breakpoint
CREATE TRIGGER team_members_one_team_per_event
BEFORE INSERT OR UPDATE OF team_id, user_id ON team_members
FOR EACH ROW EXECUTE FUNCTION enforce_one_team_per_event();
