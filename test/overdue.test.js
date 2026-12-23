const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

test('GET /tasks/overdue trả về các việc quá hạn sắp theo hạn cũ nhất', async () => {
  const app = await startApp({ today: '2026-12-14' });
  try {
    const res = await app.request('GET', '/tasks/overdue');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 2);
    assert.equal(res.body[0].id, 2);
    assert.equal(res.body[0].days_overdue, 4);
    assert.equal(res.body[1].id, 5);
    assert.equal(res.body[1].days_overdue, 1);
  } finally {
    await app.close();
  }
});

test('GET /tasks/overdue trả về mảng rỗng khi không có việc trễ', async () => {
  const app = await startApp({ today: '2026-12-01' });
  try {
    const res = await app.request('GET', '/tasks/overdue');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, []);
  } finally {
    await app.close();
  }
});
