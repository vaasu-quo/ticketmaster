// test-concurrent-hold.js
async function attemptHold() {
  const res = await fetch('http://localhost:5000/events/45/seats/2/hold', {
    method: 'POST',
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}

async function main() {
  // fire both requests at the same instant — don't await one before starting the other
  const [first, second] = await Promise.all([
    attemptHold(),
    attemptHold(),
  ]);

  console.log('Request A:', first.status, first.body);
  console.log('Request B:', second.status, second.body);

  const successes = [first, second].filter(r => r.status === 200).length;
  const conflicts = [first, second].filter(r => r.status === 409).length;

  console.log(`\n${successes} succeeded, ${conflicts} got 409`);

  if (successes === 1 && conflicts === 1) {
    console.log('✅ Lock behaved correctly — exactly one winner.');
  } else {
    console.log('❌ Unexpected result — check your NX logic.');
  }
}

main();