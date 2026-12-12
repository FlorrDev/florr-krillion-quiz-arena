CREATE OR REPLACE FUNCTION public.kr_prepare_questions(qs jsonb)
RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path = public AS $function$
DECLARE item jsonb; rarity text; ar jsonb; answer text; accepted jsonb; answers jsonb; prepared jsonb := '[]'::jsonb; total integer;
BEGIN
IF qs IS NULL OR jsonb_typeof(qs) <> 'array' THEN RAISE EXCEPTION 'Add exactly seven questions'; END IF;
IF jsonb_array_length(qs) <> 7 THEN RAISE EXCEPTION 'Add exactly seven questions'; END IF;
FOR item IN SELECT value FROM jsonb_array_elements(qs) LOOP
 IF COALESCE(length(trim(item->>'prompt')),0) NOT BETWEEN 1 AND 300 THEN RAISE EXCEPTION 'Every question needs a prompt'; END IF;
 IF item->'answers' IS NULL OR jsonb_typeof(item->'answers') <> 'object' THEN RAISE EXCEPTION 'Every question needs at least one accepted answer'; END IF;
 IF EXISTS (SELECT 1 FROM jsonb_object_keys(item->'answers') k WHERE k NOT IN ('Common','Unusual','Rare','Epic','Legendary','Mythic','Ultra','Super','Eternal')) THEN RAISE EXCEPTION 'Unknown answer rarity'; END IF;
 answers := '{}'::jsonb; total := 0;
 FOR rarity IN SELECT unnest(ARRAY['Common','Unusual','Rare','Epic','Legendary','Mythic','Ultra','Super','Eternal']) LOOP
  ar := COALESCE(item->'answers'->rarity,'[]'::jsonb);
  IF jsonb_typeof(ar) <> 'array' THEN RAISE EXCEPTION 'Answers must be lists'; END IF;
  IF jsonb_array_length(ar) > 20 THEN RAISE EXCEPTION 'Use at most 20 answers per rarity'; END IF;
  accepted := '[]'::jsonb;
  FOR answer IN SELECT jsonb_array_elements_text(ar) LOOP
   IF answer IS NULL THEN RAISE EXCEPTION 'Answers must be text'; END IF;
   answer := trim(answer);
   IF answer = '' THEN CONTINUE; END IF;
   IF length(answer) > 100 THEN RAISE EXCEPTION 'Answers must be 1–100 characters'; END IF;
   accepted := accepted || jsonb_build_array(answer); total := total + 1;
  END LOOP;
  answers := answers || jsonb_build_object(rarity,accepted);
 END LOOP;
 IF total = 0 THEN RAISE EXCEPTION 'Every question needs at least one accepted answer'; END IF;
 IF (SELECT count(*) FROM jsonb_each(answers) a CROSS JOIN LATERAL jsonb_array_elements_text(a.value) v) <> (SELECT count(DISTINCT lower(trim(v))) FROM jsonb_each(answers) a CROSS JOIN LATERAL jsonb_array_elements_text(a.value) v) THEN RAISE EXCEPTION 'Each answer must belong to only one rarity per question'; END IF;
 prepared := prepared || jsonb_build_array(jsonb_build_object('prompt',trim(item->>'prompt'),'answers',answers));
END LOOP;
RETURN prepared;
END $function$;
REVOKE ALL ON FUNCTION public.kr_prepare_questions(jsonb) FROM PUBLIC, anon, authenticated;
DO $patch$
DECLARE definition text; start_at integer; end_at integer;
BEGIN
 definition := pg_get_functiondef('public.kr_game(text,jsonb)'::regprocedure);
 start_at := strpos(definition,'FOR item IN SELECT value FROM jsonb_array_elements(qs) LOOP');
 end_at := strpos(definition,'IF length(payload->>''creator_token'')<32');
 IF start_at = 0 OR end_at <= start_at THEN RAISE EXCEPTION 'Quiz validation patch target not found'; END IF;
 definition := substring(definition FROM 1 FOR start_at - 1) || 'qs := public.kr_prepare_questions(qs);' || chr(10) || substring(definition FROM end_at);
 IF strpos(definition,'FROM kr_quizzes mq WHERE mq.official)') = 0 THEN RAISE EXCEPTION 'Mod list patch target not found'; END IF;
 definition := replace(definition,'FROM kr_quizzes mq WHERE mq.official)', 'FROM kr_quizzes mq WHERE mq.official AND (mq.release_at > now() OR mq.id = (SELECT current_daily.id FROM kr_quizzes current_daily WHERE current_daily.official AND current_daily.release_at <= now() ORDER BY current_daily.release_at DESC, current_daily.created_at DESC LIMIT 1)))');
 EXECUTE definition;
END $patch$;