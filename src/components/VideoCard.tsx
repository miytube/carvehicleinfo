export function VideoCard({ id,title,thumbnail }: { id:string;title:string;thumbnail:string;[key:string]:unknown }) {
 return <a href={`https://miytube.com/watch?v=${encodeURIComponent(id)}`} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-border bg-card overflow-hidden hover:border-primary">
 {thumbnail && <img src={thumbnail} alt="" loading="lazy" width="320" height="180" className="aspect-video w-full object-cover"/>}
 <span className="block p-3 text-sm font-semibold">{title}</span></a>;
}
