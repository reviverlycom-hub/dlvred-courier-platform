import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nvmvjklvdmliynjqhufc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52bXZqa2x2ZG1saXluanFodWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzMjc3MTksImV4cCI6MjA3NzkwMzcxOX0.oiXNbNqqXPaZHSOOtx072tZvW6U17Gu0App_J2SyTHw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
