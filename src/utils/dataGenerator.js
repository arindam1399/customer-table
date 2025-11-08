const FIRST_NAMES = [
  "Aarav", "Isha", "Rahul", "Mia", "John",
  "Sara", "David", "Liam", "Emma", "Noah"
];

const LAST_NAMES = [
  "Sharma", "Patel", "Singh", "Brown",
  "Smith", "Garcia", "Lee", "Kumar", "Das", "Taylor"
];

const ADDED_BY = ["System", "Agent A", "Agent B", "Bot", "Campaign"];

function randomItem(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function makeRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function generateCustomer(id, rng) {
  const first = randomItem(FIRST_NAMES, rng);
  const last = randomItem(LAST_NAMES, rng);
  const name = `${first} ${last}`;

  const phone =
    "+91-" +
    (6000000000 + Math.floor(rng() * 3999999999))
      .toString()
      .slice(0, 10);

  const email =
    `${first.toLowerCase()}.${last.toLowerCase()}${id % 1000}@example.com`;

  const score = Math.floor(rng() * 1000); // 0–999

  const now = Date.now();
  const past = now - 365 * 24 * 60 * 60 * 1000;
  const ts = new Date(past + rng() * (now - past));

  const addedBy = randomItem(ADDED_BY, rng);

  const avatar = name.charAt(0).toUpperCase();

  return {
    id,
    name,
    phone,
    email,
    score,
    lastMessageAt: ts.toISOString(),
    addedBy,
    avatar
  };
}


export function generateCustomersInBatches({
  total,
  batchSize = 20000,
  onChunk,
  onDone
}) {
  const rng = makeRng(42);
  let current = 1;
  let cancelled = false;

  function step() {
    if (cancelled) return;

    const chunk = [];
    const limit = Math.min(current + batchSize, total + 1);

    for (; current < limit; current++) {
      chunk.push(generateCustomer(current, rng));
    }

    onChunk(chunk, current - 1, total);

    if (current <= total) {
      setTimeout(step, 0);
    } else if (onDone) {
      onDone();
    }
  }

  step();

  return () => {
    cancelled = true;
  };
}
