import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";

export default function CustomButtonsBackOut({
  text = "Volver",
  to = "/members",
  onClick,
  disabled = false,
  colorClass = "bg-gray-600",
  icon: Icon = ArrowLeftIcon,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(to);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`
        ${colorClass}
        text-white
        px-4 py-2
        rounded
        flex items-center gap-2
        disabled:opacity-50
        disabled:cursor-not-allowed
      `}
    >
      <Icon className="h-5 w-5" />
      {text}
    </button>
  );
}
