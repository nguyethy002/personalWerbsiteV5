import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";
import "../../styles/global/DiscordLink.scss";

// The invite to my Discord community. If it ever expires, change it here.
const DISCORD_INVITE = "https://discord.gg/NU3jgX3d7";

const DiscordLink = ({ children }: { children: string }) => (
  <a className="discord-link" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
    <FontAwesomeIcon icon={faDiscord} aria-hidden="true" />
    {children}
  </a>
);

export default DiscordLink;
