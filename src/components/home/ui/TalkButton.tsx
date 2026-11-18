import Link from "next/link";
import Strings from "@/constants/strings";

const TalkButtons = () => {
  return (
    <div className="flex flex-wrap gap-4">
      <Link
        className="app__filled_btn min-w-[10rem] !px-7 !py-3 text-center"
        href={Strings.telegramLink}
        target="_blank"
      >
        Let&apos;s talk
      </Link>

      <Link
        className="app__outlined_btn min-w-[10rem] !px-7 !py-3 text-center"
        href="/cv"
      >
        View CV
      </Link>
    </div>
  );
};

export default TalkButtons;
