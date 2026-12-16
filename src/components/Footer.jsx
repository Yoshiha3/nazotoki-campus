import { SCHOOL_NAME } from '../data/common.js';

export default function Footer() {
  return (
    <footer className="flex flex-col gap-1 text-xs text-[#8994b6]">
      <p className="m-0">
        ※ このサイトは{SCHOOL_NAME}の公式サイトではありません（文化祭展示用の体験ゲームです）。
      </p>
      <p className="m-0">
        アドレスバーは書き換えて Enter で移動できます。ドメイン部分は省略してもOK（例：
        <span className="font-mono text-[13px]">/robots.txt</span>）。
      </p>
    </footer>
  );
}
