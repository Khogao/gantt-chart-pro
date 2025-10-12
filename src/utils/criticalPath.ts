// Minimal critical path calculation for tasks with dependencies
// Input: tasks: Array of { id, duration, dependencies?: string[] }
// Output: Set of task ids that are on a longest path (critical)
export function computeCriticalPath(tasks) {
  const map = new Map();
  tasks.forEach(t => map.set(t.id, { ...t, succ: [] }));

  // build successor lists
  tasks.forEach(t => {
    (t.dependencies || []).forEach(predId => {
      const pred = map.get(predId);
      if (pred) pred.succ.push(t.id);
    });
  });

  // Topological order via Kahn's algorithm
  const indeg = new Map();
  map.forEach((v, k) => indeg.set(k, 0));
  map.forEach((v) => v.succ.forEach(s => indeg.set(s, (indeg.get(s) || 0) + 1)));

  const q = [];
  indeg.forEach((d, id) => { if (d === 0) q.push(id); });

  const topo = [];
  while (q.length) {
    const id = q.shift();
    topo.push(id);
    map.get(id).succ.forEach(s => {
      indeg.set(s, indeg.get(s) - 1);
      if (indeg.get(s) === 0) q.push(s);
    });
  }

  // If topo size < tasks size, there is a cycle; return empty set
  if (topo.length < tasks.length) return new Set();

  // longest path to node (in days)
  const longest = new Map();
  topo.forEach(id => longest.set(id, 0));

  topo.forEach(id => {
    const node = map.get(id);
    const base = longest.get(id) || 0;
    const finish = base + (node.duration || 0);
    node.succ.forEach(sid => {
      const cur = longest.get(sid) || 0;
      if (finish > cur) longest.set(sid, finish);
    });
  });

  // find max finish
  let maxFinish = -Infinity;
  const finishMap = new Map();
  topo.forEach(id => {
    const node = map.get(id);
    const start = longest.get(id) || 0;
    const finish = start + (node.duration || 0);
    finishMap.set(id, finish);
    if (finish > maxFinish) maxFinish = finish;
  });

  // Walk backwards to collect tasks that lie on any path reaching maxFinish
  const critical = new Set();
  // nodes with finish == maxFinish are end nodes
  const ends = topo.filter(id => finishMap.get(id) === maxFinish);
  const revMap = new Map();
  map.forEach((v, k) => revMap.set(k, v.succ.slice()));

  // reverse traversal: include node if its finish equals maxFinish or leads to critical
  const predMap = new Map();
  map.forEach((v, k) => predMap.set(k, []));
  map.forEach((v, k) => {
    (v.dependencies || []).forEach(p => predMap.get(k).push(p));
  });

  const stack = [...ends];
  while (stack.length) {
    const id = stack.pop();
    if (critical.has(id)) continue;
    critical.add(id);
    (predMap.get(id) || []).forEach(p => stack.push(p));
  }

  return critical;
}
