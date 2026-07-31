const fs = require('fs');
// Manually load .env.local
try {
  const env = fs.readFileSync('.env.local', 'utf8');
  env.split('\n').forEach(line => {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim();
  });
} catch(e) {}

const { createClient } = require('@supabase/supabase-js');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error('❌ Missing Supabase env vars');
  process.exit(1);
}

const supabase = createClient(url, key);

async function run() {
  console.log('\n🔍 Testing Supabase connection...\n');

  // 1. Test connection - fetch members
  const { data: members, error: membersError } = await supabase.from('members').select('*');
  if (membersError) {
    console.error('❌ MEMBERS TABLE ERROR:', membersError.message);
  } else {
    console.log(`✅ Members table OK — ${members.length} members found`);
    if (members.length > 0) console.log('   First member:', members[0].display_name);
  }

  // 2. Test confession insert
  const TEST_AUTHOR = '__test_author__';
  const TEST_TARGET = 'user-anushka';
  const TEST_TEXT   = 'AUTOMATED TEST - SAFE TO DELETE';

  // Clean up any previous test record first
  await supabase.from('confessions').delete()
    .eq('author_key', TEST_AUTHOR)
    .eq('target_member_id', TEST_TARGET);

  const { data: inserted, error: insertErr } = await supabase
    .from('confessions')
    .insert({ author_key: TEST_AUTHOR, target_member_id: TEST_TARGET, confession_text: TEST_TEXT })
    .select()
    .single();

  if (insertErr) {
    console.error('❌ CONFESSION INSERT ERROR:', insertErr.message);
  } else {
    console.log('✅ Confession insert OK — ID:', inserted.id);
  }

  // 3. Test read
  const { data: fetched, error: fetchErr } = await supabase
    .from('confessions')
    .select('*')
    .eq('author_key', TEST_AUTHOR)
    .single();

  if (fetchErr || !fetched) {
    console.error('❌ CONFESSION READ ERROR:', fetchErr?.message);
  } else {
    console.log('✅ Confession read OK — text:', fetched.confession_text);
  }

  // 4. Delete test record
  const { error: delErr } = await supabase.from('confessions')
    .delete()
    .eq('author_key', TEST_AUTHOR);

  if (delErr) {
    console.error('❌ CONFESSION DELETE ERROR:', delErr.message);
  } else {
    console.log('✅ Test record deleted — DB is clean\n');
  }

  // Summary
  if (!membersError && !insertErr && !fetchErr && !delErr) {
    console.log('🎉 ALL SUPABASE CHECKS PASSED\n');
  } else {
    console.log('⚠️  Some checks failed — see above\n');
    process.exit(1);
  }
}

run().catch(e => { console.error('Fatal:', e); process.exit(1); });
