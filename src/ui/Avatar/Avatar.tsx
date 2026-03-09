import "./avatar.css";

type AvatarProps = {
  /**
   * Image source URL
   */
  src?: string;
  /**
   * User's display name, used for initials fallback and alt text
   */
  name: string;
  /**
   * Size of the avatar
   */
  size?: "small" | "medium" | "large";
  /**
   * Online status indicator
   */
  status?: "online" | "offline" | "busy";
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export const Avatar = ({
  src,
  name,
  size = "medium",
  status,
}: AvatarProps) => {
  return (
    <div className={`avatar avatar-size-${size}`}>
      {src ? (
        <img className="avatar-img" src={src} alt={name} />
      ) : (
        <span className="avatar-initials">{getInitials(name)}</span>
      )}
      {status && (
        <span className={`avatar-status avatar-status-${status}`} />
      )}
    </div>
  );
};
