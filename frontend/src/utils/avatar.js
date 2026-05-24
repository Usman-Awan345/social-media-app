const BROKEN_DEFAULT_AVATAR = 'res.cloudinary.com/demo/image/upload/v1312461206/default_avatar.png';

export const createAvatarFallback = (name = 'User') => {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="avatarGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#db2777"/>
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="80" fill="url(#avatarGradient)"/>
      <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
        font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#ffffff">
        ${initials}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const getAvatarUrl = (user) => {
  if (!user?.avatar || user.avatar.includes(BROKEN_DEFAULT_AVATAR)) {
    return createAvatarFallback(user?.name || user?.username);
  }

  return user.avatar;
};

export const handleAvatarError = (event, user) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = createAvatarFallback(user?.name || user?.username);
};
