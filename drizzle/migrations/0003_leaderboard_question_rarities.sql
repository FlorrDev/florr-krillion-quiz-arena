DO $migration$
DECLARE definition text; old_fragment text := 'jsonb_build_object(''name'',sc.name,''score'',sc.score,''created_at'',sc.created_at)'; new_fragment text := 'jsonb_build_object(''name'',sc.name,''score'',sc.score,''created_at'',sc.created_at,''rarities'',(SELECT jsonb_agg(result.value->''rarity'' ORDER BY result.ordinality) FROM (SELECT submitted_run.results FROM public.kr_runs submitted_run WHERE submitted_run.quiz_id=sc.quiz_id AND submitted_run.browser_hash=sc.browser_hash AND submitted_run.submitted LIMIT 1) earned CROSS JOIN LATERAL jsonb_array_elements(earned.results) WITH ORDINALITY AS result(value,ordinality)))';
BEGIN
 definition := pg_get_functiondef('public.kr_game(text,jsonb)'::regprocedure);
 IF strpos(definition,old_fragment)=0 THEN RAISE EXCEPTION 'Expected leaderboard projection not found'; END IF;
 EXECUTE replace(definition,old_fragment,new_fragment);
END;
$migration$;