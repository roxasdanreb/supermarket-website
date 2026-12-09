function readUsers() {
  const users = JSON.parse(localStorage.getItem('shopnest_users') || '[]');
  if (!Array.isArray(users)) {
    throw new Error('Saved account data is invalid. Please try again.');
  }
  return users;
}

function readCurrentUser() {
  const currentUser = JSON.parse(localStorage.getItem('shopnest_current_user') || 'null');
  if (!currentUser || typeof currentUser.email !== 'string') {
    throw new Error('Please log in again to continue.');
  }
  return currentUser;
}

export async function authRequest(path, payload) {
  if (path === '/logout') {
    localStorage.removeItem('shopnest_current_user');
    return { message: 'You have been logged out.' };
  }

  if (path !== '/change-password') {
    throw new Error(`Unsupported account request: ${path}`);
  }

  const currentUser = readCurrentUser();
  const users = readUsers();
  const userIndex = users.findIndex((user) => user
    && typeof user.email === 'string'
    && user.email.toLowerCase() === currentUser.email.toLowerCase());
  if (userIndex === -1) {
    throw new Error('Your account could not be found. Please log in again.');
  }

  const user = users[userIndex];
  if (user.password !== payload.currentPassword) {
    throw new Error('Your current password is incorrect.');
  }
  if (typeof payload.newPassword !== 'string' || payload.newPassword.length < 6) {
    throw new Error('Your new password must be at least 6 characters long.');
  }

  const updatedUsers = users.slice();
  updatedUsers[userIndex] = { ...user, password: payload.newPassword };
  localStorage.setItem('shopnest_users', JSON.stringify(updatedUsers));
  return { message: 'Your password has been updated.' };
}
