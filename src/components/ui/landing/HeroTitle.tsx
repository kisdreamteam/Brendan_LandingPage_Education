type HeroTitleProps = {
  title: string;
};

export default function HeroTitle({ title }: HeroTitleProps) {
  return <h1>{title}</h1>;
}
