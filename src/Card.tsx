interface CardProps {
  name: string;
  title: string;
  image: string;
  url: string;
}

export default function Card({ name, title, image, url }: CardProps) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="m-[20px] rounded-xl overflow-hidden border border-white/10 hover:border-white/30 transition-all">
      <img src={image} alt={title} className="w-200 aspect-video object-cover" />
      <div className="p-4">
        <p className="font-bold text-base sm:text-xl">{name}</p>
        <p className="text-white/60 text-sm sm:text-">{title}</p>
      </div>
    </a>
  );
}