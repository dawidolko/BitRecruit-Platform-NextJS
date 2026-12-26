import { Button } from "@mantine/core";
import { IconApps } from "@tabler/icons-react";

import s from "./styles.module.scss";

export default function Hero() {
  return (
    <div className={s.hero}>
      <div className={s.heroBg}></div>
      <div className={s.heroBgGradients}>
        <div className={s.gradient}></div>
        <div className={s.gradient}></div>
      </div>
      <h1 className={s.title}>
        Launch Your Career in <span className={s.titleGradient}>Tech</span>
      </h1>
      <p className={s.description}>
        Developer jobs in Poland and Europe with the salary range in every offer. Filter by technology, seniority and pay.
      </p>
      <Button
        component="a"
        href="#main-start"
        rightSection={<IconApps size={14} />}>
        Explore offers
      </Button>
    </div>
  );
}
