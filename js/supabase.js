const SUPABASE_URL = 'https://ktwsznnfiyvrdghxxlcx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0d3N6bm5maXl2cmRnaHh4bGN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0OTE0MzEsImV4cCI6MjA5NTA2NzQzMX0.1lrFwjwwqTQgjv0ckZ7xpS3KgdgBsnM0DWxvXArIG9c';

const { createClient } = supabase;
window.m7Supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('✅ CASAWA HACKS: Base de datos enlazada');