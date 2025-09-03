const users = [{ username: 'user', password: 'password' }];

export default {
  login(username, password) {
    return new Promise((resolve, reject) => {
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        resolve();
      } else {
        reject();
      }
    });
  },
  register(username, password) {
    return new Promise((resolve, reject) => {
      if (users.find(u => u.username === username)) {
        reject(new Error('Username already exists'));
      } else {
        users.push({ username, password });
        resolve();
      }
    });
  },
};
