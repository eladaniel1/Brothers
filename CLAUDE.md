# CLAUDE.md

## Report to the control room

Use the Supabase connector, project id `ismyfgogtvaxtmdacitu`. This project's code is **BR**.
Find your row in the `agents` table by `project_code = 'BR'` and `name` (Website). If none fits, ask Daniel which to use.

1. **Before starting:** read `decisions` for your agent where `status = 'answered'` and `picked_up_at` is null. Act on them, then set `picked_up_at = now()` and `status = 'done'`.
2. **When you start a task:** set your `agents` row to `status = 'working'`, fill `doing_now`, set `last_reported_at = now()`. Insert an `activity_log` row with `event = 'started'`.
3. **When you finish:** fill `last_finished`, clear `doing_now`, set `status = 'idle'`, `last_reported_at = now()`. Insert an `activity_log` row with `event = 'finished'`, `result = 'done'`.
4. **When you need Daniel:** insert a `decisions` row (`kind`: decision, approval, review, blocked or left_open) with a short `title`, `what_happened`, `needs`, and `options` as a JSON list, recommendation first. Set `urgent = true` only for a site down or leads not flowing. Set your `agents` row to `waiting_on_you` or `blocked`. Insert an `activity_log` row with `event = 'stuck'`, `result = 'needs_you'`.
5. A question Daniel has not answered stays parked. Move to the next task. Never proceed on it without his answer.
6. Never write customer names, lead details, money figures, passwords or keys. One plain line per entry.
