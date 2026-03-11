import creativesPlusIcon from "~/assets/icons/creatives +.svg";
import { Button } from "~/components/atoms/button";

type ChangeBackgroundActionProps = {
  onClick?: () => void;
};

export function ChangeBackgroundAction({ onClick }: ChangeBackgroundActionProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className="h-34 w-153 rounded-10 bg-transparent p-2 text-xs font-medium text-white bg-black/10 cursor-pointer"
    >
      <img src={creativesPlusIcon} alt="Woman image" aria-hidden="true" className="h-5 w-5" />
      <span>Change background</span>
    </Button>
  );
}
