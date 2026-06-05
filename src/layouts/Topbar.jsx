import SearchInput from '../components/form/SearchInput';
import NotificationBell from '../components/notification-bell/NotificationBell';
import Avatar from '../components/avatar/Avatar';

export default function Topbar({
  wordmark = 'Sweet Medical',
  user = { name: 'Usuario' },
  notifCount = 0,
  onNotifClick,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Buscar...',
}) {
  return (
    <header className="sm-top">
      <div className="wm">{wordmark}</div>
      <SearchInput
        value={searchValue}
        onChange={onSearchChange}
        placeholder={searchPlaceholder}
      />
      <NotificationBell count={notifCount} onClick={onNotifClick} />
      <Avatar
        name={user.name}
        src={user.src}
        bg={user.bg}
        fg={user.fg}
        size={40}
      />
    </header>
  );
}
