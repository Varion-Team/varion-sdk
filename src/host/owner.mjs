import fs from 'node:fs';

// The user the folder belongs to, when that is somebody else than the user of this process. Its
// name, or the "#1001" that sudo also takes; '' on Windows and when the owner is not known.
export function otherOwner(dir, { uid = process.getuid?.(), users = '/etc/passwd' } = {}) {
  if (uid === undefined) return '';
  let owner;
  try {
    owner = fs.statSync(dir).uid;
  } catch {
    return '';
  }
  if (owner === uid) return '';
  try {
    const entries = fs.readFileSync(users, 'utf8').split('\n');
    const entry = entries.map((line) => line.split(':')).find((fields) => fields[2] === `${owner}`);
    if (entry?.[0]) return entry[0];
  } catch {
    // the number is enough
  }
  return `#${owner}`;
}
